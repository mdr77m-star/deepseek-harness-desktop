import Foundation
import WebKit

/// Session state model. Depends only on Core (PairingProfile / PairingStore / LoopbackProxy /
/// NetworkMonitor / MobileAppUpdateChecker) and does not change the Core protocol layer.
@MainActor
final class MobileSessionViewModel: ObservableObject {
    enum State: Equatable {
        case unpaired
        case connecting(String)
        case connected
        case failed(String)
    }

    @Published private(set) var state: State = .unpaired
    @Published private(set) var workbenchURL: URL?
    @Published var scannerPresented = false
    @Published var availableAppUpdate: MobileAppUpdate?

    let networkMonitor = NetworkMonitor()

    private let store = PairingStore()
    private var profile: PairingProfile?
    private var proxy: LoopbackProxy?
    private var foregroundRecoveryTask: Task<Void, Never>?
    private var lastNetworkGeneration: UInt64 = 0

    init() {
        if let stored = store.load() {
            profile = stored
            Task { await activate(stored, pairing: false) }
        }
        checkForMobileAppUpdate()
    }

    // MARK: - Derived state for the UI (paired → connecting → workbench / reconnect after failure)

    /// Whether a desktop has been saved before, regardless of current availability.
    var isPaired: Bool { profile != nil }

    /// Host name of the paired desktop.
    var pairedDesktopHost: String? { profile?.pairURL.host }

    /// Whether an encrypted WSS/443 fallback route is available.
    var usesRelayFallback: Bool { profile?.relay != nil }

    /// One-line summary of the paired connection for the “Recently used computers” card.
    var connectionSummary: String? {
        guard let profile else { return nil }
        let host = profile.pairURL.host ?? "Desktop"
        return profile.relay == nil
            ? "\\(host) · Direct local-network connection"
            : "\\(host) · Local network preferred, encrypted relay used when needed"
    }

    /// Progress copy shown while connecting.
    var connectingDetail: String? {
        if case .connecting(let detail) = state { return detail }
        return nil
    }

    /// Failure reason.
    var failureMessage: String? {
        if case .failed(let message) = state { return message }
        return nil
    }

    // MARK: - App update check (optional while active; failures never block pairing)

    func checkForMobileAppUpdate() {
        guard let value = Bundle.main.object(forInfoDictionaryKey: "HarnessMobileUpdateManifestURL") as? String,
              !value.isEmpty, let manifestURL = URL(string: value) else { return }
        let currentVersion = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "0.0.0"
        Task {
            do { availableAppUpdate = try await MobileAppUpdateChecker.check(manifestURL: manifestURL, currentVersion: currentVersion) }
            catch { /* A failed optional foreground update check must not block pairing. */ }
        }
    }

    func dismissOptionalAppUpdate() {
        guard availableAppUpdate?.required != true else { return }
        availableAppUpdate = nil
    }

    // MARK: - Pairing

    func connect(_ value: String) {
        guard let next = PairingProfile.parse(value) else {
            scannerPresented = false
            state = .failed("The QR code or connection address is invalid. Generate a new pairing QR code on the desktop.")
            return
        }
        do { try store.save(next) }
        catch {
            scannerPresented = false
            state = .failed(error.localizedDescription)
            return
        }
        profile = next
        scannerPresented = false
        Task { await activate(next, pairing: true) }
    }

    func handleDeepLink(_ url: URL) { connect(url.absoluteString) }

    // MARK: - Connect / reconnect

    /// Reconnect using the saved pairing information.
    func retry() {
        guard let profile else { return }
        Task { await activate(profile, pairing: false) }
    }

    /// When the app returns to the foreground, restore the existing proxy/route without rebuilding or reloading the workbench.
    func sceneBecameActive() {
        guard let profile else { return }
        guard foregroundRecoveryTask == nil else { return }
        if case .connecting = state { return }
        guard networkMonitor.available else {
            if workbenchURL != nil {
                state = .connecting("Network disconnected. Reconnecting automatically when it is available…")
            }
            return
        }
        foregroundRecoveryTask = Task { [weak self] in
            guard let self else { return }
            defer { foregroundRecoveryTask = nil }
            await recoverFromForeground(profile)
        }
    }

    /// Report a workbench page-load failure while keeping the page mounted so the user can retry.
    func workbenchFailed(_ detail: String) {
        guard workbenchURL != nil else { return }
        state = .failed(detail.isEmpty ? "Workbench loading failed. Please retry." : detail)
    }

    func networkChanged() {
        guard networkMonitor.generation != lastNetworkGeneration, let profile else { return }
        lastNetworkGeneration = networkMonitor.generation
        proxy?.networkChanged()
        state = networkMonitor.available ? .connecting("Network changed. Reconnecting…") : .connecting("Network disconnected. Reconnecting automatically when it is available…")
        guard networkMonitor.available else { return }
        Task { await activate(profile, pairing: false) }
    }

    // MARK: - Forget pairing

    func forgetDesktop() {
        store.forget()
        profile = nil
        workbenchURL = nil
        proxy?.stop()
        proxy = nil
        WKWebsiteDataStore.default().removeData(ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(), modifiedSince: .distantPast) {}
        state = .unpaired
    }

    // MARK: - Internal

    private func recoverFromForeground(_ profile: PairingProfile) async {
        guard self.profile == profile else { return }
        do {
            let activeProxy: LoopbackProxy
            if let proxy {
                activeProxy = proxy
                proxy.update(profile: profile)
                proxy.networkChanged()
            } else {
                activeProxy = LoopbackProxy(profile: profile)
                proxy = activeProxy
            }
            let port = try await activeProxy.start()
            guard self.profile == profile else { return }
            if workbenchURL == nil {
                workbenchURL = profile.stableOrigin(localPort: port)
            }
            state = .connected
        } catch {
            guard self.profile == profile else { return }
            state = networkMonitor.available
                ? .failed(error.localizedDescription)
                : .connecting("Network disconnected. Reconnecting automatically when it is available…")
        }
    }

    private func activate(_ profile: PairingProfile, pairing: Bool) async {
        state = .connecting(profile.relay == nil ? "Connecting to Desktop…" : "Trying the local network. An encrypted WSS/443 route will be used if needed…")
        do {
            let activeProxy: LoopbackProxy
            if let proxy {
                activeProxy = proxy
                proxy.update(profile: profile)
            } else {
                activeProxy = LoopbackProxy(profile: profile)
                proxy = activeProxy
            }
            let port = try await activeProxy.start()
            workbenchURL = pairing ? profile.stablePairURL(localPort: port) : profile.stableOrigin(localPort: port)
            state = .connected
        } catch {
            state = .failed(error.localizedDescription)
        }
    }
}