import SwiftUI

/// Root view. Navigation: paired workbench ↔ unpaired pairing screen.
/// Connection state appears as a banner above the workbench, preserving the page for retry when a connection is interrupted.
struct ContentView: View {
    @EnvironmentObject private var model: MobileSessionViewModel
    @Environment(\.openURL) private var openURL
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    @State private var manualCode = ""
    @State private var confirmForget = false
    @State private var workbenchLoading = false

    var body: some View {
        NavigationStack {
            Group {
                if let url = model.workbenchURL {
                    workbench(url)
                } else {
                    PairingView(manualCode: $manualCode, confirmForget: $confirmForget)
                }
            }
            .navigationTitle("DeepSeek Harness")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .navigationBarTrailing) {
                    if model.isPaired {
                        Button {
                            model.retry()
                        } label: {
                            Image(systemName: "arrow.clockwise")
                        }
                        .disabled(model.state == .connected)
                        .accessibilityLabel("Reconnect")
                        .accessibilityHint("Reconnect to the previously saved computer")
                        Button("Forget computer") { confirmForget = true }
                            .accessibilityHint("Clear pairing information and sign-in data saved on this device")
                    }
                }
            }
        }
        .fullScreenCover(isPresented: $model.scannerPresented) {
            QRScannerView(
                onCode: { model.connect($0) },
                onCancel: { model.scannerPresented = false }
            )
            .ignoresSafeArea()
        }
        .confirmationDialog("Forget the paired desktop?", isPresented: $confirmForget, titleVisibility: .visible) {
            Button("Forget and clear local sign-in data", role: .destructive) { model.forgetDesktop() }
            Button("Cancel", role: .cancel) {}
        }
        .alert("A new mobile app version is available", isPresented: Binding(
            get: { model.availableAppUpdate != nil },
            set: { if !$0 { model.dismissOptionalAppUpdate() } }
        )) {
            if let update = model.availableAppUpdate {
                Button("Open App Store / TestFlight") { openURL(update.storeURL) }
                if !update.required { Button("Later", role: .cancel) { model.dismissOptionalAppUpdate() } }
            }
        } message: {
            if let update = model.availableAppUpdate {
                Text("iOS/iPadOS version \\(update.version) is available. Under Apple platform rules, updates are installed through the App Store or TestFlight. The app does not install IPA files itself.")
            }
        }
        .onChange(of: model.networkMonitor.generation) { _ in model.networkChanged() }
        .animation(reduceMotion ? nil : .easeInOut(duration: 0.25), value: model.state)
    }

    // MARK: - Workbench (keep the page mounted and overlay connection status as a banner)

    private func workbench(_ url: URL) -> some View {
        ZStack(alignment: .top) {
            WorkbenchView(
                url: url,
                onLoadingChange: { workbenchLoading = $0 },
                onFailure: { model.workbenchFailed($0) }
            )
            .ignoresSafeArea()

            if workbenchLoading {
                ProgressView("Loading workbench…")
                    .padding(16)
                    .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 14))
                    .frame(maxHeight: .infinity, alignment: .center)
            }

            bannerOverlay
        }
    }

    @ViewBuilder private var bannerOverlay: some View {
        switch model.state {
        case .connecting(let detail):
            StatusBannerView(style: .connecting, text: detail)
                .padding(.top, 8)
                .transition(.move(edge: .top).combined(with: .opacity))
        case .failed(let message):
            StatusBannerView(style: .error, text: message, actionTitle: "Retry") { model.retry() }
                .padding(.top, 8)
                .transition(.move(edge: .top).combined(with: .opacity))
        default:
            EmptyView()
        }
    }
}