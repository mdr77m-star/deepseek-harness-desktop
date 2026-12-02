import SwiftUI

/// Connection-status banner: progress while connecting or an error that may include a retry action.
/// Used on the workbench and pairing screens. Scales with Dynamic Type and provides live VoiceOver announcements.
struct StatusBannerView: View {
    enum Style {
        case connecting
        case error
    }

    let style: Style
    let text: String
    var actionTitle: String?
    var action: (() -> Void)?

    init(style: Style, text: String, actionTitle: String? = nil, action: (() -> Void)? = nil) {
        self.style = style
        self.text = text
        self.actionTitle = actionTitle
        self.action = action
    }

    var body: some View {
        HStack(spacing: 12) {
            leadingIcon
                .accessibilityHidden(true)
            Text(text)
                .font(.subheadline.weight(.medium))
                .foregroundStyle(style == .error ? Color.red : Color.primary)
                .frame(maxWidth: .infinity, alignment: .leading)
                .accessibilityLabel(style == .error ? "Connection failed: \\(text)" : text)
            if let actionTitle, let action {
                Button(actionTitle) { action() }
                    .font(.subheadline.weight(.semibold))
                    .buttonStyle(.bordered)
                    .controlSize(.small)
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
        .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 14))
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .strokeBorder(style == .error ? Color.red.opacity(0.35) : Color.secondary.opacity(0.25))
        )
        .accessibilityElement(children: .contain)
        .accessibilityAddTraits(.updatesFrequently)
    }

    @ViewBuilder private var leadingIcon: some View {
        switch style {
        case .connecting:
            ProgressView().controlSize(.small)
        case .error:
            Image(systemName: "exclamationmark.triangle.fill")
                .foregroundStyle(.yellow)
        }
    }
}