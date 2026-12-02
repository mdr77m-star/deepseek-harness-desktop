import SwiftUI

/// Pairing screen: onboarding when no computer is paired, progress/error states during pairing,
/// and a reconnect entry for computers that have already been paired. All copy uses LocalizedStringKey literals
/// and adapts to system fonts (Dynamic Type) and dark mode.
struct PairingView: View {
    @EnvironmentObject private var model: MobileSessionViewModel
    @Binding var manualCode: String
    @Binding var confirmForget: Bool

    @ScaledMetric(relativeTo: .largeTitle) private var heroSize: CGFloat = 56

    private var canSubmitManualCode: Bool {
        !manualCode.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 22) {
                hero
                if model.isPaired, let summary = model.connectionSummary {
                    savedDesktopCard(summary)
                }
                stateMessage
                scanButton
                manualEntry
                securityFootnotes
            }
            .padding(24)
            .frame(maxWidth: 560)
            .frame(maxWidth: .infinity)
        }
        .scrollDismissesKeyboard(.interactively)
    }

    // MARK: - Intro

    private var hero: some View {
        VStack(spacing: 14) {
            Image(systemName: "laptopcomputer.and.iphone")
                .font(.system(size: heroSize, weight: .medium))
                .foregroundStyle(.teal)
                .accessibilityHidden(true)
            Text("Connect Harness Desktop")
                .font(.title2.weight(.semibold))
            Text(heroSubtitle)
                .font(.subheadline)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
        }
        .multilineTextAlignment(.center)
    }

    private var heroSubtitle: LocalizedStringKey {
        if model.isPaired {
            return "Reconnect or switch to another computer."
        }
        return "Open Harness Desktop on your computer, go to “Mobile sync,” and scan the pairing QR code displayed on the screen."
    }

    // MARK: - Paired computers

    private func savedDesktopCard(_ summary: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Label("Paired computers", systemImage: "desktopcomputer")
                .font(.headline)
            Text(summary)
                .font(.subheadline)
                .foregroundStyle(.secondary)
            HStack {
                Button {
                    model.retry()
                } label: {
                    Label("Reconnect", systemImage: "arrow.clockwise")
                }
                .buttonStyle(.bordered)
                .disabled(model.state == .connected)
                .accessibilityHint("Reconnect to this computer using the saved pairing information")
                Spacer()
                Button("Forget computer", role: .destructive) { confirmForget = true }
                    .buttonStyle(.borderless)
                    .accessibilityHint("Clear pairing information and sign-in data saved on this device")
            }
        }
        .padding(16)
        .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 16))
        .accessibilityElement(children: .contain)
    }

    // MARK: - Current connection status

    @ViewBuilder private var stateMessage: some View {
        switch model.state {
        case .unpaired, .connected:
            EmptyView()
        case .connecting(let detail):
            HStack(spacing: 12) {
                ProgressView()
                    .controlSize(.small)
                    .accessibilityHidden(true)
                Text(detail)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(14)
            .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 12))
            .accessibilityElement(children: .combine)
            .accessibilityAddTraits(.updatesFrequently)
        case .failed(let message):
            if model.isPaired {
                StatusBannerView(style: .error, text: message, actionTitle: "Retry") { model.retry() }
            } else {
                StatusBannerView(style: .error, text: message)
            }
        }
    }

    // MARK: - Scan and manual pairing

    private var scanButton: some View {
        Button {
            model.scannerPresented = true
        } label: {
            Label("Scan the pairing QR code on your computer", systemImage: "qrcode.viewfinder")
                .frame(maxWidth: .infinity)
        }
        .buttonStyle(.borderedProminent)
        .controlSize(.large)
        .accessibilityHint("Open the camera to scan the pairing QR code. Camera permission is required.")
    }

    private var manualEntry: some View {
        VStack(spacing: 10) {
            Divider()
            TextField("Or paste a harnessmobile:// pairing address", text: $manualCode, axis: .vertical)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .keyboardType(.URL)
                .textFieldStyle(.roundedBorder)
                .accessibilityLabel("Pairing address")
                .submitLabel(.go)
                .onSubmit { model.connect(manualCode) }
            Button {
                model.connect(manualCode)
            } label: {
                Text("Connect")
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.bordered)
            .disabled(!canSubmitManualCode)
        }
    }

    // MARK: - Security information

    private var securityFootnotes: some View {
        VStack(spacing: 10) {
            Label("Local network is preferred. If unreachable, an end-to-end encrypted WSS/443 fallback is used automatically.", systemImage: "lock.shield")
                .font(.footnote)
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, alignment: .leading)
            Text("The iOS/iPadOS app can securely access the Harness workbench, but it cannot control other apps like Android Accessibility Service can.")
                .font(.footnote)
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(.top, 4)
    }
}