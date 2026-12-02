import SwiftUI
import UIKit
import WebKit

/// WKWebView container for the Harness workbench.
///
/// The app injects an attachment entry into the mobile conversation composer and reuses the official conversation UI's
/// existing `paste -> intakeImages` pipeline for size checks, previews, removal, and sending. Files are selected by the user
/// through the WebKit system picker. The app does not request full photo-library or file-system access.
///
/// Apple marks `WKUIDelegate.runOpenPanel` as iOS/iPadOS 18.4+. The minimum supported version is
/// iOS 16, so this method is intentionally not implemented: Apple's documentation says iOS enables the file
/// upload panel by default. This keeps the app compatible with iOS 16–18.3 and uses the system panel on 18.4+.
struct WorkbenchView: UIViewRepresentable {
    let url: URL
    var onLoadingChange: (Bool) -> Void = { _ in }
    var onFailure: (String) -> Void

    init(url: URL, onLoadingChange: @escaping (Bool) -> Void = { _ in }, onFailure: @escaping (String) -> Void) {
        self.url = url
        self.onLoadingChange = onLoadingChange
        self.onFailure = onFailure
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(onLoadingChange: onLoadingChange, onFailure: onFailure)
    }

    func makeUIView(context: Context) -> WKWebView {
        let controller = WKUserContentController()
        controller.addUserScript(WKUserScript(source: """
          Object.defineProperty(window, 'HarnessMobilePlatform', { value: 'ios', configurable: false });
          Object.defineProperty(window, 'HarnessMobileControl', { value: Object.freeze({ status: () => 'unsupported-ios' }), configurable: false });
        """, injectionTime: .atDocumentStart, forMainFrameOnly: false))
        if let styleScript = Self.mobileStyleScript() {
            controller.addUserScript(styleScript)
        }
        if let runtimeScript = Self.mobileRuntimeScript() {
            controller.addUserScript(runtimeScript)
        }
        controller.addUserScript(WKUserScript(
            source: Self.mobileAttachmentScript,
            injectionTime: .atDocumentEnd,
            forMainFrameOnly: true
        ))

        let configuration = WKWebViewConfiguration()
        configuration.userContentController = controller
        configuration.websiteDataStore = .default()
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = .all
        configuration.applicationNameForUserAgent = "HarnessMobile/1 iOS"

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.keyboardDismissMode = .interactive
        webView.load(URLRequest(url: url, cachePolicy: .reloadRevalidatingCacheData, timeoutInterval: 30))
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
        if webView.url != url {
            webView.load(URLRequest(url: url, cachePolicy: .reloadRevalidatingCacheData, timeoutInterval: 30))
        }
    }

    /// Inject the read-only Orbit mobile style bundle that was verified on Android.
    /// A fixed style ID keeps injection idempotent across SPA reloads and repeated makeUIView calls.
    private static func mobileStyleScript() -> WKUserScript? {
        guard let resource = Bundle.main.url(forResource: "mobile-compat", withExtension: "css"),
              let css = try? String(contentsOf: resource, encoding: .utf8),
              let data = try? JSONSerialization.data(withJSONObject: [css]),
              let arrayLiteral = String(data: data, encoding: .utf8),
              arrayLiteral.count >= 2 else {
            return nil
        }
        let cssLiteral = String(arrayLiteral.dropFirst().dropLast())
        let source = """
        (() => {
          const id = 'harness-mobile-compat';
          let style = document.getElementById(id);
          if (!style) {
            style = document.createElement('style');
            style.id = id;
            (document.head || document.documentElement).appendChild(style);
          }
          const css = \(cssLiteral);
          if (style.textContent !== css) style.textContent = css;
          document.documentElement.dataset.harnessMobile = 'true';
          document.documentElement.dataset.harnessMobilePlatform = 'ios';
          return true;
        })();
        """
        return WKUserScript(source: source, injectionTime: .atDocumentEnd, forMainFrameOnly: true)
    }

    /// Inject the shared mobile runtime. The platform is fixed to iOS at document start;
    /// explicit runtime capability gates skip Android-native IME, screen capture, and control entry points.
    private static func mobileRuntimeScript() -> WKUserScript? {
        guard let resource = Bundle.main.url(forResource: "mobile-runtime", withExtension: "js"),
              let source = try? String(contentsOf: resource, encoding: .utf8) else {
            return nil
        }
        return WKUserScript(source: source, injectionTime: .atDocumentEnd, forMainFrameOnly: true)
    }

    /// Add an explicit attachment entry for touch devices to the official mobile workbench.
    /// The official composer already handles pasted images, attachment previews, size limits, and error messages; do not duplicate that logic.
    private static let mobileAttachmentScript = #"""
    (() => {
      if (window.__harnessMobileAttachmentInstaller) {
        window.__harnessMobileAttachmentInstaller();
        return;
      }

      const buttonAttribute = 'data-harness-mobile-add-photo';
      const inputAttribute = 'data-harness-mobile-photo-input';

      const deliverFiles = (composerInput, input) => {
        const files = Array.from(input.files || []);
        if (!files.length) return;
        const clipboardData = {
          items: files.map(file => ({ kind: 'file', type: file.type, getAsFile: () => file })),
          files,
          types: ['Files'],
          getData: () => ''
        };
        const event = new Event('paste', { bubbles: true, cancelable: true });
        Object.defineProperty(event, 'clipboardData', { configurable: true, value: clipboardData });
        composerInput.dispatchEvent(event);
        input.value = '';
        composerInput.focus({ preventScroll: true });
      };

      const install = () => {
        document.querySelectorAll('[data-composer-card]').forEach(card => {
          const composerInput = card.querySelector('[data-composer-input][data-phase], textarea[data-phase]');
          const commandButton = card.querySelector('button[aria-haspopup="listbox"]');
          const tools = commandButton && commandButton.parentElement;
          if (!composerInput || !tools || card.querySelector(`[${buttonAttribute}]`)) return;

          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.multiple = true;
          input.setAttribute(inputAttribute, 'true');
          input.setAttribute('aria-hidden', 'true');
          input.tabIndex = -1;
          input.style.display = 'none';
          input.addEventListener('change', () => deliverFiles(composerInput, input));

          const button = document.createElement('button');
          button.type = 'button';
          button.setAttribute(buttonAttribute, 'true');
          button.setAttribute('aria-label', 'Add photo or screenshot');
          button.setAttribute('title', 'Add photo or screenshot');
          button.textContent = 'Photo';
          button.style.cssText = [
            'box-sizing:border-box',
            'min-width:52px',
            'min-height:44px',
            'padding:0 10px',
            'border:0',
            'border-radius:12px',
            'background:transparent',
            'color:inherit',
            'font:inherit',
            'font-size:13px',
            'font-weight:600',
            'touch-action:manipulation'
          ].join(';');
          const syncDisabled = () => {
            const workspaceTrigger = composerInput.getAttribute('data-phase') === 'inert' && composerInput.getAttribute('aria-haspopup') === 'menu';
            const legacyTextarea = String(composerInput.tagName || '').toLowerCase() === 'textarea';
            button.disabled = composerInput.disabled || composerInput.getAttribute('aria-disabled') === 'true' || (!workspaceTrigger && (legacyTextarea ? composerInput.readOnly : composerInput.getAttribute('contenteditable') !== 'true'));
            button.style.opacity = button.disabled ? '0.45' : '1';
          };
          button.addEventListener('click', event => {
            event.preventDefault();
            if (!button.disabled) input.click();
          });
          new MutationObserver(syncDisabled).observe(composerInput, {
            attributes: true,
            attributeFilter: ['disabled', 'readonly', 'aria-disabled', 'contenteditable', 'data-phase']
          });
          syncDisabled();
          card.appendChild(input);
          tools.insertBefore(button, commandButton);
        });
      };

      window.__harnessMobileAttachmentInstaller = install;
      install();
      new MutationObserver(install).observe(document.documentElement, { childList: true, subtree: true });
    })();
    """#

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        let onLoadingChange: (Bool) -> Void
        let onFailure: (String) -> Void

        init(onLoadingChange: @escaping (Bool) -> Void, onFailure: @escaping (String) -> Void) {
            self.onLoadingChange = onLoadingChange
            self.onFailure = onFailure
        }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let target = navigationAction.request.url else {
                decisionHandler(.cancel)
                return
            }
            if target.scheme == "http", target.host == PairingProfile.stableHost {
                decisionHandler(.allow)
                return
            }
            if target.scheme == "about" {
                decisionHandler(.allow)
                return
            }
            if ["https", "http"].contains(target.scheme?.lowercased() ?? ""), navigationAction.navigationType == .linkActivated {
                UIApplication.shared.open(target)
            }
            decisionHandler(.cancel)
        }

        func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
            onLoadingChange(true)
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            onLoadingChange(false)
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            onLoadingChange(false)
            onFailure(error.localizedDescription)
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            onLoadingChange(false)
            onFailure(error.localizedDescription)
        }

        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            guard let presenter = topViewController() else {
                completionHandler()
                return
            }
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
            presenter.present(alert, animated: true)
        }

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
            guard let presenter = topViewController() else {
                completionHandler(false)
                return
            }
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
            presenter.present(alert, animated: true)
        }

        func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
            guard let presenter = topViewController() else {
                completionHandler(nil)
                return
            }
            let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
            alert.addTextField { field in
                field.text = defaultText ?? ""
                field.clearButtonMode = .whileEditing
            }
            alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(nil) })
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in
                completionHandler(alert.textFields?.first?.text ?? "")
            })
            presenter.present(alert, animated: true)
        }

        private func topViewController() -> UIViewController? {
            guard let scene = UIApplication.shared.connectedScenes
                .compactMap({ $0 as? UIWindowScene })
                .first(where: { $0.activationState == .foregroundActive }),
                  let root = scene.windows.first(where: { $0.isKeyWindow })?.rootViewController else {
                return nil
            }
            var top = root
            while let presented = top.presentedViewController {
                top = presented
            }
            return top
        }
    }
}
