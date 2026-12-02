const api = window.desktopHarness
const startupSplash = document.querySelector('#startupSplash')
const startupPath = document.querySelector('#startupSplash .startup-mark path')
const runtimeView = document.querySelector('#runtimeView')
const runtimeStatus = document.querySelector('#runtimeStatus')
const runtimeStatusTitle = document.querySelector('#runtimeStatusTitle')
const runtimeStatusDetail = document.querySelector('#runtimeStatusDetail')
const retryRuntime = document.querySelector('#retryRuntime')
const terminalPanel = document.querySelector('#terminalPanel')
const terminalResizeHandle = document.querySelector('#terminalResizeHandle')
const terminalHost = document.querySelector('#terminalHost')
const terminalEmpty = document.querySelector('#terminalEmpty')
const terminalShellBadge = document.querySelector('#terminalShellBadge')
const terminalWorkspace = document.querySelector('#terminalWorkspace')
const terminalStatus = document.querySelector('#terminalStatus')
const terminalStartButton = document.querySelector('#terminalStart')
const terminalInterruptButton = document.querySelector('#terminalInterrupt')
const terminalStopButton = document.querySelector('#terminalStop')
const terminalClearButton = document.querySelector('#terminalClear')
const terminalCloseButton = document.querySelector('#terminalClose')
const petQuickButton = document.querySelector('#petQuickButton')
const petPanel = document.querySelector('#petPanel')
const closePetPanelButton = document.querySelector('#closePetPanel')
const petPanelStatus = document.querySelector('#petPanelStatus')
const petFullness = document.querySelector('#petFullness')
const petFullnessText = document.querySelector('#petFullnessText')
const petEnergy = document.querySelector('#petEnergy')
const petEnergyText = document.querySelector('#petEnergyText')
const petMood = document.querySelector('#petMood')
const petMoodText = document.querySelector('#petMoodText')
const petBondTitle = document.querySelector('#petBondTitle')
const petBondLevel = document.querySelector('#petBondLevel')
const petBondProgress = document.querySelector('#petBondProgress')
const petBondSummary = document.querySelector('#petBondSummary')
const petRefinedCount = document.querySelector('#petRefinedCount')
const petStandardCount = document.querySelector('#petStandardCount')
const petFragmentCount = document.querySelector('#petFragmentCount')
const petAwakeToggle = document.querySelector('#petAwakeToggle')
const petFeedButton = document.querySelector('#petFeedButton')
const petAutoFeed = document.querySelector('#petAutoFeed')
const petAlwaysOnTop = document.querySelector('#petAlwaysOnTop')
const petProactive = document.querySelector('#petProactive')
const petCompanionStyle = document.querySelector('#petCompanionStyle')
const skinQuickButton = document.querySelector('#skinQuickButton')
const skinPickerOverlay = document.querySelector('#skinPickerOverlay')
const skinPickerGrid = document.querySelector('#skinPickerGrid')
const skinThemeTab = document.querySelector('#skinThemeTab')
const skinWallpaperTab = document.querySelector('#skinWallpaperTab')
const skinModeTab = document.querySelector('#skinModeTab')
const skinThemePane = document.querySelector('#skinThemePane')
const skinWallpaperPane = document.querySelector('#skinWallpaperPane')
const skinModePane = document.querySelector('#skinModePane')
const skinModeGrid = document.querySelector('#skinModeGrid')
const skinModeCurrent = document.querySelector('#skinModeCurrent')
const skinReducedMotion = document.querySelector('#skinReducedMotion')
const skinLowPerformance = document.querySelector('#skinLowPerformance')
const closeSkinPickerButton = document.querySelector('#closeSkinPicker')
const restoreOfficialThemeButton = document.querySelector('#restoreOfficialTheme')
const skinChooseBackgroundButton = document.querySelector('#skinChooseBackground')
const skinChooseWallpaperEngineButton = document.querySelector('#skinChooseWallpaperEngine')
const skinBrowseWallpaperEngineButton = document.querySelector('#skinBrowseWallpaperEngine')
const skinClearBackgroundButton = document.querySelector('#skinClearBackground')
const skinApplyCustomButton = document.querySelector('#skinApplyCustom')
const skinBackgroundState = document.querySelector('#skinBackgroundState')
const skinWallpaperEngineSync = document.querySelector('#skinWallpaperEngineSync')
const skinWallpaperEnginePicker = document.querySelector('#skinWallpaperEnginePicker')
const skinWallpaperEngineStatus = document.querySelector('#skinWallpaperEngineStatus')
const skinWallpaperEngineItems = document.querySelector('#skinWallpaperEngineItems')
const skinWallpaperEngineSearch = document.querySelector('#skinWallpaperEngineSearch')
const skinWallpaperEngineSearchClear = document.querySelector('#skinWallpaperEngineSearchClear')
const skinWallpaperEngineEmpty = document.querySelector('#skinWallpaperEngineEmpty')
const skinWallpaperEngineRescan = document.querySelector('#skinWallpaperEngineRescan')
const skinWallpaperEngineManual = document.querySelector('#skinWallpaperEngineManual')
const skinWallpaperEngineClose = document.querySelector('#skinWallpaperEngineClose')
const skinWallpaperLibraryItems = document.querySelector('#skinWallpaperLibraryItems')
const skinWallpaperLibraryEmpty = document.querySelector('#skinWallpaperLibraryEmpty')
const skinWallpaperLibraryMessage = document.querySelector('#skinWallpaperLibraryMessage')
const skinApplyWallpaperAppearance = document.querySelector('#skinApplyWallpaperAppearance')
const skinResetWallpaperAppearance = document.querySelector('#skinResetWallpaperAppearance')
const modelRoutingOverlay = document.querySelector('#modelRoutingOverlay')
const closeModelRoutingButton = document.querySelector('#closeModelRouting')
const modelRoutingMainProvider = document.querySelector('#modelRoutingMainProvider')
const modelRoutingMainModel = document.querySelector('#modelRoutingMainModel')
const modelRoutingSubInherit = document.querySelector('#modelRoutingSubInherit')
const modelRoutingSubIndependent = document.querySelector('#modelRoutingSubIndependent')
const modelRoutingSubSummary = document.querySelector('#modelRoutingSubSummary')
const modelRoutingSubProvider = document.querySelector('#modelRoutingSubProvider')
const modelRoutingSubModel = document.querySelector('#modelRoutingSubModel')
const modelRoutingRefreshMeters = document.querySelector('#modelRoutingRefreshMeters')
const modelRoutingMeters = document.querySelector('#modelRoutingMeters')
const modelRoutingStatus = document.querySelector('#modelRoutingStatus')
const modelRoutingSave = document.querySelector('#modelRoutingSave')
const mobileSyncOverlay = document.querySelector('#mobileSyncOverlay')
const closeMobileSyncButton = document.querySelector('#closeMobileSync')
const mobileSyncToggle = document.querySelector('#mobileSyncToggle')
const mobileSyncHeadline = document.querySelector('#mobileSyncHeadline')
const mobileSyncDetail = document.querySelector('#mobileSyncDetail')
const mobileSyncEnabledContent = document.querySelector('#mobileSyncEnabledContent')
const mobileSyncPairCard = document.querySelector('#mobileSyncPairCard')
const mobileRemoteToggle = document.querySelector('#mobileRemoteToggle')
const mobileRemoteStatus = document.querySelector('#mobileRemoteStatus')
const mobileTransportPreference = document.querySelector('#mobileTransportPreference')
const mobileRelayUrlInput = document.querySelector('#mobileRelayUrl')
const mobileRelaySave = document.querySelector('#mobileRelaySave')
const mobileRelayClear = document.querySelector('#mobileRelayClear')
const mobileRelayStatus = document.querySelector('#mobileRelayStatus')
const mobileRelayMessage = document.querySelector('#mobileRelayMessage')
const mobileSyncQr = document.querySelector('#mobileSyncQr')
const mobileSyncQrPlaceholder = document.querySelector('#mobileSyncQrPlaceholder')
const mobileSyncUrl = document.querySelector('#mobileSyncUrl')
const copyMobileSyncUrl = document.querySelector('#copyMobileSyncUrl')
const refreshMobilePairing = document.querySelector('#refreshMobilePairing')
const mobileSyncPairExpiry = document.querySelector('#mobileSyncPairExpiry')
const mobileSyncDeviceCount = document.querySelector('#mobileSyncDeviceCount')
const mobileSyncDeviceList = document.querySelector('#mobileSyncDeviceList')
const mobileControlSummary = document.querySelector('#mobileControlSummary')
const mobileControlDeviceList = document.querySelector('#mobileControlDeviceList')
const stopMobileControl = document.querySelector('#stopMobileControl')
const mobileSyncError = document.querySelector('#mobileSyncError')
const updateReadyOverlay = document.querySelector('#updateReadyOverlay')
const updateReadyTitle = document.querySelector('#updateReadyTitle')
const updateReadyNote = document.querySelector('.update-ready-note')
const updateReadyDetail = document.querySelector('#updateReadyDetail')
const updateLaterButton = document.querySelector('#updateLaterButton')
const updateNowButton = document.querySelector('#updateNowButton')
const updateLaunchError = document.querySelector('#updateLaunchError')
const updateNoticeOverlay = document.querySelector('#updateNoticeOverlay')
const updateNoticeTitle = document.querySelector('#updateNoticeTitle')
const updateNoticeSummary = document.querySelector('#updateNoticeSummary')
const updateNoticeNotes = document.querySelector('#updateNoticeNotes')
const updateNoticeLater = document.querySelector('#updateNoticeLater')
const updateNoticeRelease = document.querySelector('#updateNoticeRelease')
const updateNoticeInstall = document.querySelector('#updateNoticeInstall')

let pendingUpdateKind = 'installer'
let pendingComponentUpdate = null
let prPreviewState = { enabled: true, configured: false, checking: false, changing: false, available: false, candidate: null, progress: null, error: '' }
let gitRuntimeState = {
  loading: true, authenticating: false, preparing: false, message: '',
  git: { available: false, source: null, version: null },
  gcm: { available: false, source: null, version: null },
  sshAgent: { available: false, running: false }
}
let updateState = {
  displayVersion: 'Current version',
  pendingCount: 0,
  items: [],
  checking: false,
  checkError: '',
  installing: false,
  installProgress: null,
  installError: '',
  app: null,
  harness: null,
  preferences: { checkOnStartup: true, channel: 'stable', previewEnabled: true, lastCheckedAt: null }
}
let terminalPreferences = { shellId: null, workspace: '' }
let terminalCapabilities = { pty: false, backend: 'loading', defaultShellId: null, shells: [] }
let terminalSession = null
let terminalEmulator = null
let terminalFitAddon = null
let terminalStarting = false
let terminalResizeFrame = 0
let terminalWriteErrorShown = false
const terminalEventBacklog = []
let distributionState = {
  channel: 'direct', store: false, appUpdatesManagedByStore: false,
  nonCommercialContentAvailable: true, desktopPetAvailable: true, links: {}
}
let appearanceState = { themeId: 'porcelain-mist', customTheme: {}, wallpaperLibrary: { activeId: null, items: [] }, customBackgroundDataUrl: null, uiMode: 'official', reducedMotion: false, lowPerformance: false }
let petState = {
  status: 'idle', fullness: 80, energy: 78, mood: 72, inventory: { refined: 0, standard: 0, fragments: 0 },
  relationship: { level: 1, title: 'First meeting', progress: 0, taskStreak: 0 },
  companion: { daily: { completed: 0, tasks: 0 } },
  preferences: { enabled: true, awake: false, alwaysOnTop: true, autoFeed: true, proactive: true, companionStyle: 'warm' }
}
let modelRoutingState = { main: {}, subagent: { inheritMain: true }, providers: [], meters: { snapshots: [], loading: false, error: '' }, saving: false, saved: false, error: '' }
let mobileSyncState = {
  enabled: false,
  running: false,
  targetReady: false,
  origins: [],
  devices: [],
  pairing: null,
  control: { protocolVersion: 1, devices: [] },
  remote: { enabled: true, preference: 'auto', status: 'disabled', active: null, adapters: {} }
}
let computerUsePluginState = { loading: true, notice: '', error: '', session: null }
let computerUsePluginMutationPending = false
let relayTesting = false
let themeCatalog = []
let selectedWallpaperId = null
let wallpaperEngineLibrary = null
let wallpaperEngineReason = ''
let startupRuntimeReady = false
let startupWebviewReady = false
let startupFailed = false
let startupProgress = 0
let startupStartedAt = 0
let startupRuntimeReadyAt = 0
let startupLastFrameAt = 0
let startupFinishStartedAt = 0
let startupFinishStartProgress = 0
let startupReducedMotion = false
let updateNoticeShownVersion = null
const themeIntegration = window.harnessThemeIntegration
const modelRoutingIntegration = window.harnessModelRoutingIntegration
const workspaceLinksIntegration = window.HarnessDesktopWorkspaceLinks
const skinPickerHost = themeIntegration.createSkinPickerHost({
  overlay: skinPickerOverlay,
  trigger: skinQuickButton,
  closeSettingsDialog: () => themeIntegration.closeDesktopSettingsDialog(runtimeView)
})

const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
})[character])

const uiModeCatalog = Object.freeze([
  { id: 'official', name: 'Official Classic', description: 'Keeps the official materials and hierarchy as a stable baseline you can restore at any time.' },
  { id: 'aurora', name: 'Aurora Glass', description: 'Low-opacity glass, soft gradient lighting, and crisp thin borders.' },
  { id: 'spatial', name: 'Spatial Focus', description: 'Emphasizes the current session while keeping supporting areas visually quiet.' },
  { id: 'tactile', name: 'Tactile', description: 'Adds restrained highlights and tactile feedback to primary buttons and input areas.' }
])

const customThemeDefaults = Object.freeze({
  mode: 'dark', accent: '#6f8cff', surface: '#171b29', text: '#f4f7ff',
  wallpaperBrightness: 82, wallpaperBlur: 2, glassTransparency: 32, borderStrength: 48, readabilityStrength: 72
})

const customThemeRangeFields = Object.freeze({
  wallpaperBrightness: { input: '#skinWallpaperBrightness', output: '#skinBrightnessValue', suffix: '%' },
  wallpaperBlur: { input: '#skinWallpaperBlur', output: '#skinBlurValue', suffix: 'px' },
  glassTransparency: { input: '#skinGlassTransparency', output: '#skinGlassValue', suffix: '%' },
  borderStrength: { input: '#skinBorderStrength', output: '#skinBorderValue', suffix: '%' },
  readabilityStrength: { input: '#skinReadabilityStrength', output: '#skinReadabilityValue', suffix: '%' }
})

function shellColorWithOpacity(hex, opacity) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return hex
  const alpha = Math.round(Math.min(1, Math.max(0, opacity)) * 255).toString(16).padStart(2, '0')
  return `${hex}${alpha}`
}

function shellReadableTextShadow(text, strength) {
  const match = /^#([0-9a-f]{6})$/i.exec(text || '')
  const rgb = match ? [0, 2, 4].map(offset => Number.parseInt(match[1].slice(offset, offset + 2), 16)) : [255, 255, 255]
  const shadow = rgb[0] * .299 + rgb[1] * .587 + rgb[2] * .114 >= 150 ? '0,0,0' : '255,255,255'
  const amount = Math.min(1, Math.max(0, Number(strength) / 100))
  if (amount === 0) return 'none'
  return `0 1px 2px rgba(${shadow},${(amount * .76).toFixed(2)}),0 0 12px rgba(${shadow},${(amount * .30).toFixed(2)})`
}

function readShellCustomTheme() {
  const values = {
    mode: document.querySelector('#skinCustomMode').value,
    accent: document.querySelector('#skinCustomAccent').value,
    surface: document.querySelector('#skinCustomSurface').value,
    text: document.querySelector('#skinCustomText').value
  }
  for (const [name, field] of Object.entries(customThemeRangeFields)) values[name] = Number(document.querySelector(field.input).value)
  return values
}

function startupIsResolved() {
  return startupFailed || (startupRuntimeReady && startupWebviewReady)
}

function renderStartupProgress(value) {
  startupProgress = Math.max(startupProgress, Math.min(1, value))
  if (startupPath) startupPath.style.strokeDashoffset = String(1 - startupProgress)
  if (startupProgress >= 0.62) startupSplash?.classList.add('show-wordmark')
}

function completeStartup() {
  renderStartupProgress(1)
  startupSplash.classList.add('is-complete')
  startupSplash.setAttribute('aria-hidden', 'true')
}

function drawStartupFrame(now) {
  if (!startupSplash || startupSplash.classList.contains('is-complete')) return
  if (!startupStartedAt) startupStartedAt = now
  const elapsed = now - startupStartedAt
  const frameDelta = startupLastFrameAt ? Math.min(80, now - startupLastFrameAt) : 16
  startupLastFrameAt = now

  if (startupReducedMotion) {
    renderStartupProgress(1)
    if (startupIsResolved()) completeStartup()
    else requestAnimationFrame(drawStartupFrame)
    return
  }

  if (startupIsResolved()) {
    if (!startupFinishStartedAt) {
      startupFinishStartedAt = now
      startupFinishStartProgress = startupProgress
    }
    const remaining = 1 - startupFinishStartProgress
    const duration = Math.min(720, Math.max(280, 280 + remaining * 440))
    const ratio = Math.min(1, (now - startupFinishStartedAt) / duration)
    const eased = 1 - Math.pow(1 - ratio, 3)
    renderStartupProgress(startupFinishStartProgress + remaining * eased)
    if (ratio >= 1) completeStartup()
    else requestAnimationFrame(drawStartupFrame)
    return
  }

  let target = 0.62 * (1 - Math.exp(-elapsed / 1600))
  if (startupRuntimeReady) {
    const phaseElapsed = Math.max(0, now - startupRuntimeReadyAt)
    target = Math.max(target, 0.68 + 0.22 * (1 - Math.exp(-phaseElapsed / 700)))
  }
  const follow = 1 - Math.exp(-frameDelta / 180)
  renderStartupProgress(startupProgress + Math.max(0, target - startupProgress) * follow)
  requestAnimationFrame(drawStartupFrame)
}

function playStartupAnimation() {
  if (!startupSplash) return
  startupReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  startupSplash.classList.add('is-running')
  renderStartupProgress(0)
  requestAnimationFrame(drawStartupFrame)
}

function themePreview(theme) {
  if (theme.id === 'maid-atelier' && theme.assets?.day) return `linear-gradient(rgba(5,31,59,.08),rgba(5,31,59,.28)),url("${theme.assets.day}") center/cover`
  if (theme.id === 'custom' && appearanceState.customBackgroundDataUrl) {
    const custom = { ...customThemeDefaults, ...(appearanceState.customTheme || {}) }
    const readability = custom.readabilityStrength / 100
    const overlay = shellColorWithOpacity(custom.surface, readability * (custom.mode === 'dark' ? .40 : .33))
    const image = `url("${appearanceState.customBackgroundDataUrl}")`
    return `linear-gradient(${overlay},${overlay}),${image} center/contain no-repeat,${image} center/cover no-repeat`
  }
  return theme.preview
}

function applyShellUiMode() {
  const root = document.documentElement
  const mode = uiModeCatalog.some(entry => entry.id === appearanceState.uiMode) ? appearanceState.uiMode : 'official'
  root.dataset.shellUiMode = mode
  root.dataset.shellReducedMotion = String(appearanceState.reducedMotion === true)
  root.dataset.shellLowPerformance = String(appearanceState.lowPerformance === true)
}

function applyShellTheme() {
  const theme = themeCatalog.find(entry => entry.id === appearanceState.themeId)
  const root = document.documentElement
  if (!theme || theme.id === 'official') {
    root.removeAttribute('data-shell-theme')
    root.style.removeProperty('color-scheme')
    root.style.removeProperty('--shell-workbench-background')
    for (const name of ['--shell-surface', '--shell-layer', '--shell-layer-2', '--shell-text', '--shell-text-secondary', '--shell-text-tertiary', '--shell-border', '--shell-hover', '--shell-accent', '--shell-overlay', '--shell-text-shadow']) root.style.removeProperty(name)
    return
  }
  const custom = { ...customThemeDefaults, ...(appearanceState.customTheme || {}) }
  const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches
  const mode = theme.id === 'custom' ? custom.mode : theme.mode === 'adaptive' ? (prefersDark ? 'dark' : 'light') : theme.mode
  const glassOpacity = 1 - custom.glassTransparency / 100
  const vars = theme.id === 'custom'
    ? {
        '--dsw-alias-bg-base': shellColorWithOpacity(custom.surface, glassOpacity),
        '--dsw-alias-bg-layer-1': shellColorWithOpacity(custom.surface, Math.min(1, glassOpacity * 1.08)),
        '--dsw-alias-bg-layer-2': shellColorWithOpacity(custom.surface, Math.min(1, glassOpacity * 1.16)),
        '--dsw-alias-label-primary': custom.text,
        '--dsw-alias-label-secondary': custom.text,
        '--dsw-alias-border-l2': shellColorWithOpacity(custom.text, custom.borderStrength / 100 * .34),
        '--dsw-alias-brand-primary': custom.accent
      }
    : { ...theme.vars, ...(theme.mode === 'adaptive' && mode === 'dark' ? theme.darkVars : {}) }
  root.dataset.shellTheme = theme.id
  root.style.colorScheme = mode === 'light' ? 'light' : 'dark'
  root.style.setProperty('--shell-workbench-background', themePreview(theme))
  root.style.setProperty('--shell-surface', vars['--dsw-alias-bg-base'] || vars['--dsw-alias-bg-layer-1'] || '#181a1f')
  root.style.setProperty('--shell-layer', vars['--dsw-alias-bg-layer-1'] || vars['--dsw-alias-bg-base'] || '#202228')
  root.style.setProperty('--shell-layer-2', vars['--dsw-alias-bg-layer-2'] || vars['--dsw-alias-bg-layer-1'] || '#2a2d34')
  root.style.setProperty('--shell-text', vars['--dsw-alias-label-primary'] || '#eef0f4')
  root.style.setProperty('--shell-text-secondary', vars['--dsw-alias-label-secondary'] || vars['--dsw-alias-label-primary'] || '#a5a9b2')
  root.style.setProperty('--shell-text-tertiary', vars['--dsw-alias-label-tertiary'] || vars['--dsw-alias-label-secondary'] || '#8c929d')
  root.style.setProperty('--shell-border', vars['--dsw-alias-border-l2'] || 'rgba(210,215,225,.18)')
  root.style.setProperty('--shell-hover', vars['--dsw-alias-interactive-bg-hover'] || 'rgba(255,255,255,.08)')
  root.style.setProperty('--shell-accent', vars['--dsw-alias-brand-primary'] || '#8ba5ff')
  root.style.setProperty('--shell-overlay', mode === 'light' ? 'rgba(15,23,42,.32)' : 'rgba(2,6,16,.58)')
  root.style.setProperty('--shell-text-shadow', theme.id === 'custom' ? shellReadableTextShadow(custom.text, custom.readabilityStrength) : 'none')
}

function showSkinPickerPane(name) {
  const showWallpapers = name === 'wallpapers'
  const showModes = name === 'modes'
  if (!showWallpapers) disposeWallpaperCardPreviews()
  skinThemeTab.setAttribute('aria-selected', String(!showWallpapers && !showModes))
  skinWallpaperTab.setAttribute('aria-selected', String(showWallpapers))
  skinModeTab.setAttribute('aria-selected', String(showModes))
  skinThemePane.classList.toggle('hidden', showWallpapers || showModes)
  skinWallpaperPane.classList.toggle('hidden', !showWallpapers)
  skinModePane.classList.toggle('hidden', !showModes)
}

function wallpaperLibraryMessage(message = '', error = false) {
  skinWallpaperLibraryMessage.textContent = message
  skinWallpaperLibraryMessage.dataset.error = String(error)
}

async function applySavedWallpaper(id) {
  wallpaperLibraryMessage('Applying wallpaper from the local copy…')
  disposeWallpaperCardPreviews()
  try {
    await skinPickerHost.apply(async () => {
      appearanceState = await api.applyWallpaper(id)
      await publishAppearanceState()
      renderSkinPicker()
    })
  } catch (error) {
    wallpaperLibraryMessage(`Apply failed: ${error.message}`, true)
  }
}

async function deleteSavedWallpaper(id) {
  const item = appearanceState.wallpaperLibrary?.items?.find(entry => entry.id === id)
  if (!item) return
  if (!window.confirm(`Remove “${item.title}” from the wallpaper library? Only the Harness-managed local copy will be deleted; the original file will not be changed.`)) return
  wallpaperLibraryMessage('Removing wallpaper entry…')
  try {
    appearanceState = await api.deleteWallpaper(id)
    if (selectedWallpaperId === id) selectedWallpaperId = null
    await publishAppearanceState()
    renderSkinPicker()
    wallpaperLibraryMessage('Wallpaper entry removed.')
  } catch (error) {
    wallpaperLibraryMessage(`Removal failed: ${error.message}`, true)
  }
}

function selectWallpaperCard(id) {
  selectedWallpaperId = id
  skinWallpaperLibraryItems.querySelectorAll('[data-wallpaper-id]').forEach(card => {
    card.dataset.selected = String(card.dataset.wallpaperId === id)
  })
}

function pauseWallpaperCardPreview(card) {
  const video = card?.querySelector('video[data-wallpaper-preview]')
  if (!video) return
  video.pause()
  try { video.currentTime = 0 } catch {}
}

function disposeWallpaperCardPreview(video) {
  if (!video) return
  video.pause()
  video.removeAttribute('src')
  video.load()
}

function disposeWallpaperCardPreviews(except = null) {
  skinWallpaperLibraryItems.querySelectorAll('video[data-wallpaper-preview]').forEach(video => {
    if (video !== except) disposeWallpaperCardPreview(video)
  })
}

function playWallpaperCardPreview(card) {
  if (document.documentElement.dataset.shellLowPerformance === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const video = card?.querySelector('video[data-wallpaper-preview]')
  if (!video) return
  disposeWallpaperCardPreviews(video)
  if (!video.getAttribute('src')) {
    const source = video.dataset.previewSrc || ''
    if (!source) return
    video.src = source
    video.load()
  }
  video.play().catch(() => {})
}

function renderWallpaperLibrary() {
  const library = appearanceState.wallpaperLibrary || { activeId: null, items: [] }
  const items = Array.isArray(library.items) ? library.items : []
  if (!items.some(item => item.id === selectedWallpaperId)) selectedWallpaperId = library.activeId || items[0]?.id || null
  skinWallpaperLibraryEmpty.classList.toggle('hidden', items.length > 0)
  skinWallpaperLibraryItems.classList.toggle('hidden', items.length === 0)
  disposeWallpaperCardPreviews()
  skinWallpaperLibraryItems.innerHTML = items.map(item => {
    const current = appearanceState.themeId === 'custom' && library.activeId === item.id
    const sourceUnavailable = item.source === 'wallpaper-engine' && item.sourceStatus === 'unavailable'
    const preview = item.available && item.previewUrl
      ? item.kind === 'video'
        ? `<video data-wallpaper-preview data-preview-src="${escapeHtml(item.previewUrl)}" preload="none" muted loop playsinline aria-hidden="true"></video><span class="skin-wallpaper-preview-kind" aria-hidden="true">Hover to preview video</span>`
        : `<img data-wallpaper-preview src="${escapeHtml(item.previewUrl)}" alt="" loading="lazy" decoding="async" />`
      : `<span class="skin-wallpaper-preview-placeholder">${item.available ? (item.kind === 'video' ? 'Loading video preview' : 'Loading preview') : 'Local copy is unavailable'}</span>`
    const badge = !item.available
      ? '<span class="skin-wallpaper-badge" data-warning="true">Copy unavailable</span>'
      : current
        ? '<span class="skin-wallpaper-badge" data-active="true">In use</span>'
        : sourceUnavailable
          ? '<span class="skin-wallpaper-badge" data-warning="true">Source cannot be synced</span>'
          : '<span class="skin-wallpaper-badge">Saved</span>'
    const sourceText = item.source === 'wallpaper-engine'
      ? sourceUnavailable ? 'Wallpaper Engine · Local copy is still available' : 'Wallpaper Engine · Copied locally'
      : 'Local import · Copied locally'
    return `
      <article class="skin-wallpaper-library-card" role="listitem" tabindex="0" data-wallpaper-id="${escapeHtml(item.id)}" data-selected="${item.id === selectedWallpaperId}" data-unavailable="${!item.available}" aria-label="${escapeHtml(item.title)}，${item.kind === 'video' ? 'Video' : 'Image'}">
        <span class="skin-wallpaper-library-preview" data-kind="${escapeHtml(item.kind)}" data-unavailable="${!item.available}">${preview}</span>
        <div class="skin-wallpaper-library-body">
          <div class="skin-wallpaper-library-title"><strong>${escapeHtml(item.title)}</strong>${badge}</div>
          <div class="skin-wallpaper-library-meta">${item.kind === 'video' ? 'Video' : 'Image'} · ${sourceText}</div>
          <div class="skin-wallpaper-library-card-actions">
            <button type="button" data-action="apply" ${item.available ? '' : 'disabled'}>${current ? 'In use' : 'Use this wallpaper'}</button>
            <button type="button" data-action="delete">${item.available ? 'Remove' : 'Remove unavailable entry'}</button>
          </div>
        </div>
      </article>`
  }).join('')
  skinWallpaperLibraryItems.querySelectorAll('[data-wallpaper-id]').forEach(card => {
    card.addEventListener('click', event => {
      if (!event.target.closest('button')) selectWallpaperCard(card.dataset.wallpaperId)
    })
    card.addEventListener('dblclick', event => {
      if (!event.target.closest('button') && card.dataset.unavailable !== 'true') applySavedWallpaper(card.dataset.wallpaperId)
    })
    card.addEventListener('keydown', event => {
      if (event.target.closest('button') || (event.key !== 'Enter' && event.key !== ' ')) return
      event.preventDefault()
      selectWallpaperCard(card.dataset.wallpaperId)
    })
    card.addEventListener('pointerenter', () => playWallpaperCardPreview(card))
    card.addEventListener('pointerleave', () => pauseWallpaperCardPreview(card))
    card.addEventListener('focusin', () => playWallpaperCardPreview(card))
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget)) pauseWallpaperCardPreview(card)
    })
    card.querySelector('[data-action="apply"]').addEventListener('click', () => applySavedWallpaper(card.dataset.wallpaperId))
    card.querySelector('[data-action="delete"]').addEventListener('click', () => deleteSavedWallpaper(card.dataset.wallpaperId))
  })
}

function renderUiModePicker() {
  const selectedMode = uiModeCatalog.find(entry => entry.id === appearanceState.uiMode) || uiModeCatalog[0]
  skinModeCurrent.textContent = selectedMode.name
  skinReducedMotion.checked = appearanceState.reducedMotion === true
  skinLowPerformance.checked = appearanceState.lowPerformance === true
  skinModeGrid.innerHTML = uiModeCatalog.map(mode => `
    <button type="button" class="skin-mode-card" data-ui-mode="${mode.id}" data-selected="${mode.id === selectedMode.id}">
      <span class="skin-mode-preview" data-preview="${mode.id}" aria-hidden="true"></span>
      <span class="skin-mode-body"><strong>${mode.name}</strong><span>${mode.description}</span></span>
    </button>`).join('')
  skinModeGrid.querySelectorAll('[data-ui-mode]').forEach(button => button.addEventListener('click', async () => {
    appearanceState = await api.setUiPreferences({ uiMode: button.dataset.uiMode || 'official' })
    await publishAppearanceState()
    renderUiModePicker()
  }))
}

function renderSkinPicker() {
  skinPickerGrid.innerHTML = themeCatalog.map(theme => `
    <article class="skin-picker-card" data-skin-id="${escapeHtml(theme.id)}" data-selected="${theme.id === appearanceState.themeId}" tabindex="0">
      <div class="skin-picker-preview" style="background:${escapeHtml(themePreview(theme))}"></div>
      <div class="skin-picker-body">
        <div class="skin-picker-title"><strong>${escapeHtml(theme.name)}</strong><span class="skin-picker-license" data-nc="${Boolean(theme.nonCommercial)}">${escapeHtml(theme.license)}</span></div>
        <div class="skin-picker-description">${escapeHtml(theme.description)}</div>
        <div class="skin-picker-meta"><span class="skin-picker-author">${escapeHtml(theme.author)}</span><span>${theme.id === appearanceState.themeId ? 'Currently selected' : 'Double-click to apply'}</span>${theme.source ? `<button type="button" class="skin-picker-source" data-source="${escapeHtml(theme.source)}">Source</button>` : ''}</div>
      </div>
    </article>`).join('')
  skinPickerGrid.querySelectorAll('[data-skin-id]').forEach(card => {
    const apply = async () => {
      await skinPickerHost.apply(async () => {
        appearanceState = await api.setTheme(card.dataset.skinId || 'official')
        await publishAppearanceState()
      })
    }
    card.addEventListener('dblclick', event => {
      if (!event.target.closest('[data-source]')) apply().catch(() => {})
    })
    card.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      apply().catch(() => {})
    })
  })
  skinPickerGrid.querySelectorAll('[data-source]').forEach(button => button.addEventListener('click', event => {
    event.stopPropagation()
    api.openLink(event.currentTarget.dataset.source || '').catch(() => {})
  }))
  const custom = { ...customThemeDefaults, ...(appearanceState.customTheme || {}) }
  document.querySelector('#skinCustomMode').value = custom.mode
  document.querySelector('#skinCustomAccent').value = custom.accent
  document.querySelector('#skinCustomSurface').value = custom.surface
  document.querySelector('#skinCustomText').value = custom.text
  for (const [name, field] of Object.entries(customThemeRangeFields)) {
    const input = document.querySelector(field.input)
    const output = document.querySelector(field.output)
    input.value = String(custom[name])
    output.textContent = `${custom[name]}${field.suffix}`
  }
  skinClearBackgroundButton.disabled = !appearanceState.customBackgroundDataUrl && !appearanceState.customBackgroundVideoDataUrl
  const backgroundFile = appearanceState.customTheme?.backgroundFile || ''
  const animated = /\.(?:gif|apng)$/i.test(backgroundFile)
  const wallpaperEngineBound = Boolean(appearanceState.customTheme?.wallpaperEngineProject)
  skinWallpaperEngineSync.disabled = !wallpaperEngineBound
  skinChooseWallpaperEngineButton.disabled = false
  skinWallpaperEngineSync.title = wallpaperEngineBound ? 'Reads the project source and updates the managed local copy only when you click' : 'The current wallpaper is not a Wallpaper Engine project'
  const wallpaperPrefix = wallpaperEngineBound ? 'Wallpaper Engine local copy; ' : ''
  skinBackgroundState.textContent = appearanceState.customBackgroundVideoDataUrl
    ? `${wallpaperPrefix}${appearanceState.themeId === 'custom' ? 'Video wallpaper is in use' : 'Video wallpaper is saved'}`
    : appearanceState.customBackgroundDataUrl
      ? animated ? `${wallpaperPrefix}${appearanceState.themeId === 'custom' ? 'Animated wallpaper is in use' : 'Animated wallpaper is saved'}` : `${wallpaperPrefix}${appearanceState.themeId === 'custom' ? 'Image wallpaper is in use' : 'Image wallpaper is saved'}`
      : 'No wallpaper is currently active'
  renderWallpaperLibrary()
  renderUiModePicker()
}

const petStatusLabels = {
  idle: 'Resting',
  working: 'Working alongside you',
  'needs-input': 'A task is waiting for your decision',
  blocked: 'A task needs attention',
  ready: 'Task completed',
  celebrating: 'Celebrating task completion',
  sleeping: 'Resting and recharging'
}

const petMoodLabels = { happy: 'Happy', content: 'Content', sad: 'Low' }

function renderPetState(next = petState) {
  petState = next
  const inventory = next.inventory || {}
  const preferences = next.preferences || {}
  petQuickButton.dataset.status = next.status || 'idle'
  petPanelStatus.textContent = petStatusLabels[next.status] || petStatusLabels.idle
  petFullness.value = Math.max(0, Math.min(100, Number(next.fullness) || 0))
  petFullnessText.textContent = `${Math.round(petFullness.value)}%`
  petEnergy.value = Math.max(0, Math.min(100, Number(next.energy) || 0))
  petEnergyText.textContent = `${Math.round(petEnergy.value)}%`
  petMood.value = Math.max(0, Math.min(100, Number(next.mood) || 0))
  petMoodText.textContent = petMoodLabels[next.moodBand] || `${Math.round(petMood.value)}%`
  const relationship = next.relationship || {}
  const daily = next.companion?.daily || {}
  petBondTitle.textContent = relationship.title || 'First meeting'
  petBondLevel.textContent = `Lv.${Math.max(1, Number(relationship.level) || 1)}`
  petBondProgress.value = Math.max(0, Math.min(100, Number(relationship.progress) || 0))
  const completed = Math.max(0, Number(daily.completed) || 0)
  const total = Math.max(completed, Number(daily.tasks) || 0)
  const streak = Math.max(0, Number(relationship.taskStreak) || 0)
  petBondSummary.textContent = total > 0
    ? `Completed today: ${completed}/${total}${streak > 1 ? ` · ${streak}` : ''}`
    : 'No shared tasks today yet'
  petRefinedCount.textContent = inventory.refined || 0
  petStandardCount.textContent = inventory.standard || 0
  petFragmentCount.textContent = inventory.fragments || 0
  petAwakeToggle.classList.toggle('primary', !preferences.awake)
  petAutoFeed.checked = preferences.autoFeed !== false
  petAlwaysOnTop.checked = preferences.alwaysOnTop !== false
  petProactive.checked = preferences.proactive !== false
  petCompanionStyle.value = ['calm', 'warm', 'playful'].includes(preferences.companionStyle) ? preferences.companionStyle : 'warm'
  petFeedButton.disabled = Number(next.fullness) >= 100 || ![inventory.fragments, inventory.standard, inventory.refined].some(value => Number(value) > 0)
  petAwakeToggle.textContent = preferences.awake ? 'Hide Maid Whale' : 'Wake Maid Whale'
}

function openPetPanel() {
  closeSkinPicker()
  renderPetState()
  petPanel.classList.remove('hidden')
  petPanel.setAttribute('aria-hidden', 'false')
  petQuickButton.setAttribute('aria-expanded', 'true')
  closePetPanelButton.focus()
}

function closePetPanel() {
  petPanel.classList.add('hidden')
  petPanel.setAttribute('aria-hidden', 'true')
  petQuickButton.setAttribute('aria-expanded', 'false')
}

function openSkinPicker({ fromSettings = false } = {}) {
  closePetPanel()
  applyShellTheme()
  applyShellUiMode()
  showSkinPickerPane('themes')
  wallpaperLibraryMessage('')
  renderSkinPicker()
  skinPickerHost.open({ fromSettings })
  closeSkinPickerButton.focus()
}

function closeSkinPicker() {
  disposeWallpaperCardPreviews()
  disposeWallpaperEnginePreviews()
  skinPickerHost.close()
}

function disposeWallpaperEnginePreviews(except = null) {
  skinWallpaperEngineItems.querySelectorAll('video[data-wallpaper-engine-preview]').forEach(video => {
    if (video === except) return
    video.pause()
    video.removeAttribute('src')
    video.load()
  })
}

function wallpaperEngineProjectPreviewUrl(project) {
  const previewUrl = String(project.previewUrl || '').trim()
  return previewUrl.startsWith('harness-wallpaper:') ? previewUrl : ''
}

function playWallpaperEnginePreview(card) {
  if (document.documentElement.dataset.shellLowPerformance === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const video = card.querySelector('video[data-wallpaper-engine-preview]')
  if (!video) return
  disposeWallpaperEnginePreviews(video)
  if (!video.getAttribute('src') && video.dataset.previewSrc) {
    video.src = video.dataset.previewSrc
    video.load()
  }
  video.play().catch(() => {})
}

function openWallpaperEnginePicker() {
  wallpaperEngineLibrary = null
  wallpaperEngineReason = ''
  skinWallpaperEngineSearch.value = ''
  skinWallpaperEngineSearchClear.disabled = true
  skinWallpaperEnginePicker.classList.remove('hidden')
  skinWallpaperEngineStatus.textContent = 'Scanning local Steam library…'
  disposeWallpaperEnginePreviews()
  skinWallpaperEngineItems.innerHTML = ''
  skinWallpaperEngineEmpty.classList.add('hidden')
  skinWallpaperEngineSearch.disabled = true
  skinBrowseWallpaperEngineButton.disabled = true
  api.listWallpaperEngineProjects().then(library => {
    renderWallpaperEnginePicker(library)
  }).catch(error => {
    skinWallpaperEngineStatus.textContent = `Scan failed: ${error.message}`
    wallpaperEngineLibrary = null
  }).finally(() => {
    skinBrowseWallpaperEngineButton.disabled = false
    skinWallpaperEngineSearch.disabled = false
  })
}

function renderWallpaperEnginePicker(library, reason = '') {
  wallpaperEngineLibrary = library || wallpaperEngineLibrary
  wallpaperEngineReason = reason || wallpaperEngineReason
  const projects = (wallpaperEngineLibrary && wallpaperEngineLibrary.projects) || []
  const skipped = (wallpaperEngineLibrary && wallpaperEngineLibrary.skipped) || {}
  const query = skinWallpaperEngineSearch.value.trim().toLocaleLowerCase('en-US')
  const filtered = projects.filter(project => [project.title, project.directory, project.kind === 'video' ? 'Video' : 'Image', project.source === 'workshop' ? 'Workshop' : 'Local project']
    .some(value => String(value || '').toLocaleLowerCase('en-US').includes(query)))
  const reasonText = {
    'multiple-current': 'Multiple displays are using different importable wallpapers. Please choose one.',
    'ambiguous-profile': 'The Wallpaper Engine configuration contains multiple users, so the current user cannot be identified reliably. Please choose a wallpaper.',
    'unsupported-current': 'The current Wallpaper Engine wallpaper is an unsupported scene, web, or application project. Choose an image or video project instead.',
    'config-unavailable': 'Unable to read the current Wallpaper Engine selection. Choose an installed project instead.',
    'no-current': 'Wallpaper Engine has no current wallpaper selection. Choose an installed project instead.',
    'current-unavailable': 'The current wallpaper project has moved or cannot be read. Choose an available project instead.'
  }[wallpaperEngineReason] || ''
  skinWallpaperEngineSearchClear.disabled = !query
  skinWallpaperEngineEmpty.classList.toggle('hidden', !query || filtered.length > 0)
  if (!projects.length) {
    skinWallpaperEngineStatus.textContent = `${reasonText ? `${reasonText} ` : ''}No importable image or video projects were found in the local Steam library. You can select a project folder manually.`
    skinWallpaperEngineItems.innerHTML = ''
    return
  }
  const skippedNote = skipped.unsupported ? ` · Skipped ${skipped.unsupported} scene/web projects` : ''
  const filterNote = query ? ` · Showing ${filtered.length} matches` : ''
  skinWallpaperEngineStatus.textContent = `${reasonText ? `${reasonText} ` : ''}Found ${projects.length} projects${skippedNote}${filterNote}. Only the selected project will be copied and applied.`
  disposeWallpaperEnginePreviews()
  skinWallpaperEngineItems.innerHTML = filtered.map(project => {
    const kindLabel = project.kind === 'video' ? 'Video' : 'Image'
    const sourceLabel = project.source === 'workshop' ? 'Workshop' : 'Local project'
    const previewUrl = wallpaperEngineProjectPreviewUrl(project)
    const preview = previewUrl
      ? project.kind === 'video'
        ? `<video data-wallpaper-engine-preview data-preview-src="${escapeHtml(previewUrl)}" preload="none" muted loop playsinline aria-hidden="true"></video><span class="skin-wallpaper-preview-kind" aria-hidden="true">Hover to preview video</span>`
        : `<img data-wallpaper-engine-preview src="${escapeHtml(previewUrl)}" alt="" loading="lazy" decoding="async" />`
      : `<span class="skin-wallpaper-preview-placeholder">${kindLabel}preview unavailable</span>`
    return `
      <article class="skin-wallpaper-item" role="listitem" data-kind="${escapeHtml(project.kind)}" aria-label="${escapeHtml(project.title)}，${kindLabel}，${sourceLabel}">
        <span class="skin-wallpaper-item-preview">${preview}</span>
        <span class="skin-wallpaper-item-body">
          <span class="skin-wallpaper-item-title">${escapeHtml(project.title)}</span>
          <span class="skin-wallpaper-item-meta">${kindLabel} · ${sourceLabel}${project.current ? ' · In use on current display' : ''}</span>
          <span class="skin-wallpaper-item-path" title="${escapeHtml(project.directory)}">${escapeHtml(project.directory)}</span>
          <button type="button" data-import-project="${escapeHtml(project.directory)}" aria-label="Select and apply ${escapeHtml(project.title)}">Select and apply</button>
        </span>
      </article>`
  }).join('')
  skinWallpaperEngineItems.querySelectorAll('.skin-wallpaper-item').forEach(card => {
    card.addEventListener('pointerenter', () => playWallpaperEnginePreview(card))
    card.addEventListener('pointerleave', () => disposeWallpaperEnginePreviews())
    card.addEventListener('focusin', () => playWallpaperEnginePreview(card))
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget)) disposeWallpaperEnginePreviews()
    })
  })
  skinWallpaperEngineItems.querySelectorAll('[data-import-project]').forEach(item => item.addEventListener('click', () => activateWallpaperEngineProject(item.dataset.importProject)))
}

async function importCurrentWallpaperEngineProject() {
  disposeWallpaperEnginePreviews()
  skinWallpaperEnginePicker.classList.add('hidden')
  skinChooseWallpaperEngineButton.disabled = true
  skinChooseWallpaperEngineButton.textContent = 'Detecting and copying…'
  wallpaperLibraryMessage('Reading the current Wallpaper Engine selection. Only the selected wallpaper will be copied…')
  try {
    const result = await api.importCurrentWallpaperEngine()
    if (result?.status === 'imported' && result.appearance) {
      await skinPickerHost.apply(async () => {
        appearanceState = result.appearance
        await publishAppearanceState()
        renderSkinPicker()
        return true
      })
      return
    }
    skinWallpaperEnginePicker.classList.remove('hidden')
    renderWallpaperEnginePicker(result?.library, result?.reason)
    wallpaperLibraryMessage('No unique, supported current wallpaper was found. Choose one below; scanning does not copy any files.')
  } catch (error) {
    wallpaperLibraryMessage(`Failed to import current wallpaper: ${error.message}`, true)
  } finally {
    skinChooseWallpaperEngineButton.disabled = false
    skinChooseWallpaperEngineButton.textContent = 'Import current Wallpaper Engine wallpaper'
  }
}

async function activateWallpaperEngineProject(directory) {
  skinWallpaperEngineStatus.textContent = 'Importing and copying to the Harness local folder…'
  skinChooseWallpaperEngineButton.disabled = true
  try {
    await skinPickerHost.apply(async () => {
      appearanceState = await api.applyWallpaperEngineProject(directory)
      await publishAppearanceState()
      renderSkinPicker()
    })
  } catch (error) {
    skinWallpaperEngineStatus.textContent = `Import failed: ${error.message}`
    skinWallpaperEnginePicker.classList.remove('hidden')
    skinChooseWallpaperEngineButton.disabled = false
  }
}

let modelRoutingDirty = false
let modelRoutingSubDraft = { provider: '', model: '' }

function shellModelMeterAmount(value, unit) {
  if (value === null || value === undefined || value === '') return '—'
  const number = Number(value)
  if (!Number.isFinite(number)) return `${escapeHtml(value)}${unit ? ` ${escapeHtml(unit)}` : ''}`
  if (/^[A-Z]{3}$/.test(unit || '')) {
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: unit }).format(number) } catch {}
  }
  return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(number)}${unit ? ` ${escapeHtml(unit)}` : ''}`
}

function shellModelMeterPercent(value) {
  return `${Math.max(0, Math.min(100, Number(value) || 0)).toFixed(0)}%`
}

function shellModelResetText(seconds) {
  if (!seconds) return ''
  const date = new Date(Number(seconds) * 1000)
  return Number.isNaN(date.getTime()) ? '' : `Resets: ${new Intl.DateTimeFormat('en-US', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date)}`
}

function shellModelMeterRow(meter) {
  if (meter.kind === 'balance') return `
    <div class="model-routing-meter-row"><div class="model-routing-meter-row-head"><span>${escapeHtml(meter.label || 'Balance')}</span><span>${escapeHtml(meter.currency || '')}</span></div>
    <div class="model-routing-meter-value">${shellModelMeterAmount(meter.total, meter.currency)}</div>
    <div class="model-routing-meter-detail">Bonus ${shellModelMeterAmount(meter.granted, meter.currency)} · Topped up ${shellModelMeterAmount(meter.toppedUp, meter.currency)}</div></div>`
  if (meter.kind === 'usage-window') return `
    <div class="model-routing-meter-row"><div class="model-routing-meter-row-head"><span>${escapeHtml(meter.label || 'Plan usage')}</span><span>Remaining ${shellModelMeterPercent(meter.remainingPercent)}</span></div>
    <div class="model-routing-meter-bar"><span style="width:${shellModelMeterPercent(meter.usedPercent)}"></span></div>
    <div class="model-routing-meter-detail">Used ${shellModelMeterPercent(meter.usedPercent)}${shellModelResetText(meter.resetsAt) ? ` · ${escapeHtml(shellModelResetText(meter.resetsAt))}` : ''}</div></div>`
  if (meter.kind === 'spending-budget') return `
    <div class="model-routing-meter-row"><div class="model-routing-meter-row-head"><span>${escapeHtml(meter.label || 'Spending limit')}</span><span>Remaining ${shellModelMeterPercent(meter.remainingPercent)}</span></div>
    <div class="model-routing-meter-value">${escapeHtml(meter.used)} / ${escapeHtml(meter.limit)}</div>
    <div class="model-routing-meter-detail">${escapeHtml(shellModelResetText(meter.resetsAt))}</div></div>`
  if (meter.kind === 'token-counter') return `
    <div class="model-routing-meter-row"><div class="model-routing-meter-row-head"><span>${escapeHtml(meter.label || 'Usage')}</span></div><div class="model-routing-meter-value">${shellModelMeterAmount(meter.value, meter.unit)}</div></div>`
  return ''
}

function shellModelMeterStateLabel(snapshot) {
  return ({ ready: snapshot.stale ? 'Last result' : 'Live', unsupported: 'Unsupported', 'auth-required': 'Authorization required', unavailable: 'Unavailable', error: 'Refresh failed' })[snapshot.status] || snapshot.status
}

function shellModelFillSelect(select, rows, selected, placeholder) {
  const normalized = rows.map(row => typeof row === 'string' ? { value: row, label: row } : row).filter(row => row.value)
  if (selected && !normalized.some(row => row.value === selected)) normalized.unshift({ value: selected, label: selected })
  const html = `<option value="">${escapeHtml(placeholder)}</option>${normalized.map(row => `<option value="${escapeHtml(row.value)}">${escapeHtml(row.label || row.value)}</option>`).join('')}`
  if (select.innerHTML !== html) select.innerHTML = html
  select.value = selected || ''
}

function setShellModelSubagentMode(inherited) {
  modelRoutingSubInherit.setAttribute('aria-pressed', String(inherited))
  modelRoutingSubIndependent.setAttribute('aria-pressed', String(!inherited))
  for (const select of [modelRoutingSubProvider, modelRoutingSubModel]) {
    select.disabled = inherited
    select.setAttribute('aria-disabled', String(inherited))
  }
}

function renderShellModelMeters() {
  const metersState = modelRoutingState.meters || {}
  const snapshots = metersState.snapshots || []
  modelRoutingMeters.innerHTML = snapshots.length ? snapshots.map(snapshot => `
    <div class="model-routing-meter-provider">
      <div class="model-routing-meter-provider-head"><strong>${escapeHtml(snapshot.provider?.name || snapshot.provider?.id || 'Provider')}</strong><span class="model-routing-meter-state">${escapeHtml(shellModelMeterStateLabel(snapshot))}</span></div>
      ${(snapshot.meters || []).map(shellModelMeterRow).join('')}
      ${snapshot.message ? `<div class="model-routing-meter-message">${escapeHtml(snapshot.message)}</div>` : ''}
      ${snapshot.action ? `<a href="#" class="model-routing-meter-action" data-hd-meter-url="${escapeHtml(snapshot.action.url)}">${escapeHtml(snapshot.action.label)}</a>` : ''}
    </div>`).join('') : `<div class="model-routing-meter-message">${metersState.error ? `Failed to read usage: ${escapeHtml(metersState.error)}` : 'No providers configured.'}</div>`
  modelRoutingMeters.querySelectorAll('[data-hd-meter-url]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault()
    api.openLink(link.dataset.hdMeterUrl || '').catch(() => {})
  }))
  modelRoutingRefreshMeters.disabled = Boolean(metersState.loading)
  modelRoutingRefreshMeters.textContent = metersState.loading ? 'Refreshing…' : 'Refresh usage'
}

function renderModelRoutingPage() {
  const state = modelRoutingState
  const providerRows = (state.providers || []).map(row => ({ value: row.id, label: row.name && row.name !== row.id ? `${row.name} (${row.id})` : row.id }))
  const initialMain = (window.harnessModelRoutingIntegration || {}).selectInitialRoute
    ? window.harnessModelRoutingIntegration.selectInitialRoute(state)
    : { provider: state.main?.provider || '', model: state.main?.model || '' }
  const modelsFor = provider => state.providers?.find(row => row.id === provider)?.models || []
  const mainProviderValue = modelRoutingDirty ? modelRoutingMainProvider.value : (initialMain.provider || state.main?.provider || '')
  const mainModelValue = modelRoutingDirty ? modelRoutingMainModel.value : (initialMain.model || state.main?.model || '')
  if (!modelRoutingDirty) {
    modelRoutingSubDraft = {
      provider: (state.subagent?.provider || initialMain.provider) || '',
      model: (state.subagent?.model || initialMain.model) || ''
    }
  }
  shellModelFillSelect(modelRoutingMainProvider, providerRows, mainProviderValue, 'Select provider')
  shellModelFillSelect(modelRoutingMainModel, modelsFor(modelRoutingMainProvider.value).map(value => ({ value, label: value })), mainModelValue, 'Select model')
  const inherited = modelRoutingDirty ? modelRoutingSubInherit.getAttribute('aria-pressed') === 'true' : state.subagent?.inheritMain !== false
  const subProviderValue = inherited ? modelRoutingMainProvider.value : modelRoutingSubDraft.provider
  const subModelValue = inherited ? modelRoutingMainModel.value : modelRoutingSubDraft.model
  shellModelFillSelect(modelRoutingSubProvider, providerRows, subProviderValue, 'Select provider')
  shellModelFillSelect(modelRoutingSubModel, modelsFor(modelRoutingSubProvider.value).map(value => ({ value, label: value })), subModelValue, 'Select model')
  setShellModelSubagentMode(inherited)
  const subRoute = modelRoutingSubProvider.value && modelRoutingSubModel.value
    ? `${modelRoutingSubProvider.value} / ${modelRoutingSubModel.value}`
    : inherited ? 'Waiting for primary model selection' : 'Not fully configured'
  modelRoutingSubSummary.textContent = inherited
    ? `Following primary model: currently synced to ${subRoute}; switch to “Choose separately” to edit.`
    : `Separate selection: currently set to ${subRoute}. You can edit the provider and model below.`
  modelRoutingStatus.dataset.error = state.error ? 'true' : 'false'
  modelRoutingStatus.textContent = state.error
    ? `Save failed: ${state.error}`
    : state.saved
      ? 'Saved. Primary-model and subagent routing changes take effect in new sessions.'
      : `Based on the ${state.basePreset || 'standard'} agent preset. Settings are stored in the user directory and are not overwritten by official updates.`
  modelRoutingSave.disabled = Boolean(state.saving)
  modelRoutingSave.textContent = state.saving ? 'Saving…' : 'Save model routing'
  renderShellModelMeters()
}

function openModelRouting() {
  closePetPanel()
  closeSkinPicker()
  modelRoutingDirty = false
  renderModelRoutingPage()
  modelRoutingOverlay.classList.remove('hidden')
  modelRoutingOverlay.setAttribute('aria-hidden', 'false')
  closeModelRoutingButton.focus()
}

function closeModelRouting() {
  modelRoutingOverlay.classList.add('hidden')
  modelRoutingOverlay.setAttribute('aria-hidden', 'true')
  modelRoutingDirty = false
}

function showUpdateReady(version, kind = 'installer') {
  pendingUpdateKind = kind
  applyShellTheme()
  const component = kind === 'components'
  updateReadyTitle.textContent = component ? 'Component update ready' : 'Update ready'
  updateReadyDetail.textContent = `Harness Desktop ${version || 'new version'} has been downloaded and passed security checks.`
  updateReadyNote.textContent = component
    ? 'After you click Apply, the app will close. The helper will atomically switch components, verify health, and roll back automatically if needed.'
    : 'After you click Install, the app will close and the system installer will open.'
  updateLaunchError.textContent = ''
  updateNowButton.disabled = false
  updateNowButton.textContent = component ? 'Restart and apply' : 'Install now'
  updateReadyOverlay.classList.remove('hidden')
  updateReadyOverlay.setAttribute('aria-hidden', 'false')
  updateNowButton.focus()
}

function closeUpdateReady() {
  if (updateNowButton.disabled) return
  updateReadyOverlay.classList.add('hidden')
  updateReadyOverlay.setAttribute('aria-hidden', 'true')
}

function normalizedReleaseNotes(value) {
  const lines = String(value || '')
    .replace(/\r/g, '')
    .split('\n')
    .map(line => line.trim().replace(/^[-*+]\s+/, '').replace(/^#{1,6}\s+/, ''))
    .filter(line => line && !/^Full Changelog:/i.test(line) && !/^https?:\/\//i.test(line))
    .slice(0, 6)
  return lines.length ? lines : ['Fixes known issues and improves the desktop experience.', 'See the release page for the full change list.']
}

function closeUpdateNotice() {
  if (updateNoticeInstall.disabled) return
  updateNoticeOverlay.classList.add('hidden')
  updateNoticeOverlay.setAttribute('aria-hidden', 'true')
}

function showUpdateNotice(result, { force = false } = {}) {
  if (!result?.updateAvailable || !result.latestVersion) return
  if (!force && updateNoticeShownVersion === result.latestVersion) return
  updateNoticeShownVersion = result.latestVersion
  applyShellTheme()
  updateNoticeTitle.textContent = `Harness Desktop ${result.latestVersion} is available`
  updateNoticeSummary.textContent = `Current version: ${result.currentVersion || 'unknown'}. Main changes:`
  updateNoticeNotes.replaceChildren(...normalizedReleaseNotes(result.notes).map(note => {
    const item = document.createElement('li')
    item.textContent = note
    return item
  }))
  updateNoticeRelease.hidden = !result.url
  updateNoticeRelease.dataset.url = result.url || ''
  updateNoticeInstall.disabled = false
  updateNoticeInstall.textContent = 'Update now'
  updateNoticeOverlay.classList.remove('hidden')
  updateNoticeOverlay.setAttribute('aria-hidden', 'false')
  updateNoticeInstall.focus()
}

function showComponentUpdateNotice(componentState) {
  const check = componentState?.lastCheck
  if (!componentState?.enabled || check?.mode !== 'components' || !check.releaseVersion) return false
  const planned = Array.isArray(check.components) ? check.components : []
  // Defense-in-depth: if the last check still lists components that are already
  // active at the same version (and no update is mid-flight), the "update
  // available" notice must not reappear after the update was applied.
  const active = new Map((Array.isArray(componentState?.pointer?.components) ? componentState.pointer.components : []).map(component => [component.id, component]))
  const midFlight = Boolean(componentState?.state?.phase) && !['idle', 'failed'].includes(componentState.state.phase)
  const allAlreadyActive = planned.length > 0 && planned.every(component => {
    const installed = active.get(component.id)
    return installed && installed.version === component.version
  })
  if (allAlreadyActive && !midFlight) return false
  pendingUpdateKind = 'components'
  pendingComponentUpdate = componentState
  return true
}

function renderRuntimeState(state) {
  if (state?.status === 'ready' && state.url) {
    startupRuntimeReady = true
    if (!startupRuntimeReadyAt) startupRuntimeReadyAt = performance.now()
    startupFailed = false
    if (runtimeView.src !== state.url) runtimeView.src = state.url
    runtimeStatus.classList.add('ready')
    retryRuntime.classList.add('hidden')
    return
  }
  if (state?.status === 'error') {
    startupFailed = true
  }
  runtimeStatus.classList.remove('ready')
  runtimeStatusTitle.textContent = state?.status === 'error' ? 'DeepSeek Harness failed to start' : 'Starting DeepSeek Harness…'
  runtimeStatusDetail.textContent = state?.detail || 'Preparing the official workbench'
  retryRuntime.classList.toggle('hidden', state?.status !== 'error')
}

function formatDeviceTime(value) {
  if (!value) return 'Not connected yet'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Time unknown'
  return `Last connected ${date.toLocaleString('en-US', { hour12: false })}`
}

// Optional personal relay backend calls are centralized here. If the final backend API names differ, update this location and report the change to the coordinator.
const mobileRelayApi = {
  save: url => api.setMobileSyncRelayUrl(String(url || '').trim()),
  clear: () => api.clearMobileSyncRelayUrl()
}
function mobileRelayApiAvailable() {
  return typeof api.setMobileSyncRelayUrl === 'function' && typeof api.clearMobileSyncRelayUrl === 'function'
}

function renderMobileSync(next = mobileSyncState) {
  mobileSyncState = { ...mobileSyncState, ...(next || {}) }
  const running = mobileSyncState.enabled && mobileSyncState.running
  const remote = mobileSyncState.remote || {}
  mobileSyncHeadline.textContent = running ? 'Mobile sync is enabled' : 'Mobile sync is disabled'
  mobileSyncDetail.textContent = running
    ? mobileSyncState.targetReady ? 'The desktop workbench is ready. Paired phones will connect automatically.' : 'Sync is enabled and waiting for the desktop workbench to become ready.'
    : 'When enabled, local-network connections are preferred, with secure remote routes taking over when away.'
  mobileSyncToggle.textContent = running ? 'Disable mobile sync' : 'Enable mobile sync'
  mobileSyncToggle.classList.toggle('primary', !running)
  mobileSyncEnabledContent.classList.toggle('hidden', !running)
  mobileRemoteToggle.checked = remote.enabled !== false
  mobileRemoteToggle.disabled = !running
  mobileTransportPreference.value = remote.preference || 'auto'
  mobileTransportPreference.disabled = !running || remote.enabled === false
  renderMobileRelayCard(remote)
  const nativeAdapter = (Array.isArray(remote.adapters) ? remote.adapters : []).find(adapter => adapter?.id === 'native-p2p')
  const connectedRemoteText = remote.active === 'native-p2p'
    ? nativeAdapter?.path === 'direct'
      ? 'Native P2P direct connection established'
      : nativeAdapter?.path === 'negotiating'
        ? 'Personal WSS/443 fallback connected; negotiating native P2P'
        : nativeAdapter?.path === 'relay'
          ? 'Personal encrypted WSS/443 relay connected (P2P pending or fallback)'
          : 'Native P2P / WSS secure route connected'
    : remote.active === 'wss-relay'
      ? 'Personal encrypted WSS/443 relay connected'
      : remote.active === 'easytier'
        ? 'EasyTier connected'
        : remote.active === 'tailscale'
          ? 'Tailscale connected'
          : 'Remote route connected'
  const remoteStatusText = remote.enabled === false
    ? 'Remote access is disabled; the same Wi-Fi network is still available'
    : remote.status === 'connected'
      ? connectedRemoteText
      : remote.status === 'connecting'
        ? 'Selecting an available remote route…'
        : remote.status === 'reconnecting'
          ? 'Current route interrupted; switching to a fallback automatically…'
          : remote.status === 'unavailable'
            ? 'Remote components are temporarily unavailable; the same Wi-Fi network is still available'
            : running ? 'Waiting for remote route to start' : 'Available after mobile sync is enabled'
  mobileRemoteStatus.textContent = remoteStatusText
  const pairing = mobileSyncState.pairing || {}
  mobileSyncUrl.value = pairing.shareUrl || pairing.appUrl || pairing.url || ''
  mobileSyncPairCard.classList.toggle('hidden', !pairing.qrDataUrl)
  mobileSyncQrPlaceholder.classList.toggle('hidden', Boolean(pairing.qrDataUrl))
  if (pairing.qrDataUrl) mobileSyncQr.src = pairing.qrDataUrl
  else mobileSyncQr.removeAttribute('src')
  if (pairing.expiresAt) {
    const minutes = Math.max(0, Math.ceil((new Date(pairing.expiresAt).getTime() - Date.now()) / 60000))
    mobileSyncPairExpiry.textContent = `${minutes} minutes remaining`
  } else mobileSyncPairExpiry.textContent = ''
  const devices = Array.isArray(mobileSyncState.devices) ? mobileSyncState.devices : []
  mobileSyncDeviceCount.textContent = String(devices.length)
  mobileSyncDeviceList.innerHTML = devices.length
    ? devices.map(device => `<article class="mobile-sync-device"><div><strong>${escapeHtml(device.name)}</strong><span>${escapeHtml(formatDeviceTime(device.lastSeenAt || device.createdAt))}</span></div><button type="button" data-revoke-mobile-device="${escapeHtml(device.id)}">Unpair</button></article>`).join('')
    : '<div class="mobile-sync-empty">No paired devices yet. Click “Add phone” to generate a one-time QR code.</div>'
  mobileSyncDeviceList.querySelectorAll('[data-revoke-mobile-device]').forEach(button => button.addEventListener('click', async () => {
    try {
      mobileSyncError.textContent = ''
      renderMobileSync(await api.revokeMobileDevice(button.dataset.revokeMobileDevice))
    } catch (error) { mobileSyncError.textContent = error.message }
  }))

  const controlDevices = Array.isArray(mobileSyncState.control?.devices) ? mobileSyncState.control.devices : []
  const readyControls = controlDevices.filter(device => device.ready)
  const enabledControls = controlDevices.filter(device => device.enabled)
  mobileControlSummary.textContent = readyControls.length
    ? `${readyControls.length} phone(s) ready. Turning off mobile sync or clicking Stop immediately clears queued commands.`
    : enabledControls.length
      ? 'Mobile control is authorized and waiting for the accessibility service or control route to become ready.'
      : 'Waiting for the phone to report authorization state. No actions are performed by default.'
  stopMobileControl.disabled = !enabledControls.length && !controlDevices.some(device => device.queued > 0)
  mobileControlDeviceList.innerHTML = controlDevices.length
    ? controlDevices.map(device => `<article class="mobile-control-device"><div><b>${escapeHtml(device.name || 'Android phone')} · ${device.ready ? 'Ready' : device.online ? escapeHtml(device.phase || 'Not ready') : 'Offline'}</b><span>${escapeHtml(device.detail || (device.ready ? 'Ready to receive predefined actions' : 'Complete authorization in phone settings'))}</span><code>${escapeHtml((device.capabilities || []).join(', ') || 'No capabilities reported yet')}</code></div>${device.enabled || device.queued ? `<button type="button" data-stop-mobile-control="${escapeHtml(device.id)}">Stop</button>` : ''}</article>`).join('')
    : '<div class="mobile-sync-empty">Control authorization and capabilities will appear here after a paired phone opens the latest app.</div>'
  mobileControlDeviceList.querySelectorAll('[data-stop-mobile-control]').forEach(button => button.addEventListener('click', async () => {
    button.disabled = true
    try {
      const result = await api.stopMobileControl(button.dataset.stopMobileControl)
      renderMobileSync({ control: result.state })
      await publishMobileSyncState()
    } catch (error) { mobileSyncError.textContent = error.message }
    finally { button.disabled = false }
  }))
}

function mobileRelayAdapterState(remote) {
  const adapters = Array.isArray(remote?.adapters) ? remote.adapters : []
  const active = adapters.find(adapter => adapter && adapter.id === remote?.active && ['native-p2p', 'wss-relay'].includes(adapter.id))
  return active
    || adapters.find(adapter => adapter && adapter.id === 'wss-relay' && adapter.status === 'connected')
    || adapters.find(adapter => adapter && adapter.id === 'native-p2p')
    || adapters.find(adapter => adapter && adapter.id === 'wss-relay')
    || null
}

function renderMobileRelayCard(remote = mobileSyncState.remote || {}) {
  const adapter = mobileRelayAdapterState(remote)
  const relay = mobileSyncState.relay || {}
  const savedUrl = String(relay.relayUrl || adapter?.relayUrl || remote?.relayUrl || '').trim()
  if (document.activeElement !== mobileRelayUrlInput) mobileRelayUrlInput.value = savedUrl
  mobileRelayClear.disabled = !savedUrl && relay.source !== 'invalid'
  if (relay.source === 'invalid' && !relayTesting && !mobileRelayMessage.textContent) {
    mobileRelayMessage.textContent = 'Unable to read personal relay settings. Clear to restore defaults or save the address again.'
  } else if (relay.requiresDeviceUpdate && !relayTesting && !mobileRelayMessage.textContent) {
    mobileRelayMessage.textContent = 'Relay address changed. Regenerate the QR code and scan it again on paired phones to update the remote route.'
  }
  if (relayTesting) mobileRelayStatus.textContent = 'Checking…'
  else if (relay.source === 'invalid') mobileRelayStatus.textContent = 'Configuration error · clear or save again'
  else if (!savedUrl) mobileRelayStatus.textContent = 'Not configured'
  else if (adapter?.status === 'connected') mobileRelayStatus.textContent = 'Saved · WSS/443 relay connected'
  else if (adapter?.status === 'connecting') mobileRelayStatus.textContent = 'Saved · connecting to relay…'
  else if (adapter?.status === 'disconnected' || adapter?.error) mobileRelayStatus.textContent = 'Saved · relay connection error'
  else mobileRelayStatus.textContent = 'Saved'
}

async function generateMobilePairing() {
  refreshMobilePairing.disabled = true
  mobileSyncError.textContent = ''
  mobileSyncQrPlaceholder.textContent = 'Generating QR code…'
  mobileSyncQr.removeAttribute('src')
  try { renderMobileSync(await api.beginMobilePairing()) }
  catch (error) {
    mobileSyncQrPlaceholder.classList.remove('hidden')
    mobileSyncQrPlaceholder.textContent = 'Unable to generate QR code right now'
    mobileSyncError.textContent = error.message
  } finally { refreshMobilePairing.disabled = false }
}

async function openMobileSync() {
  mobileSyncOverlay.classList.remove('hidden')
  mobileSyncOverlay.setAttribute('aria-hidden', 'false')
  closePetPanel()
  try {
    renderMobileSync(await api.getMobileSyncState())
    if (mobileSyncState.enabled && mobileSyncState.running && !mobileSyncState.devices?.length && !mobileSyncState.pairing?.qrDataUrl) await generateMobilePairing()
  } catch (error) { mobileSyncError.textContent = error.message }
}

function closeMobileSync() {
  mobileSyncOverlay.classList.add('hidden')
  mobileSyncOverlay.setAttribute('aria-hidden', 'true')
  runtimeView.focus()
}

function terminalSelectedShell() {
  const shells = Array.isArray(terminalCapabilities.shells) ? terminalCapabilities.shells : []
  const id = terminalPreferences.shellId || terminalCapabilities.defaultShellId
  return shells.find(shell => shell.id === id) || shells.find(shell => shell.available) || null
}

function updateTerminalControls() {
  const running = terminalSession?.running === true
  terminalStartButton.disabled = terminalStarting || terminalCapabilities.pty !== true
  terminalInterruptButton.disabled = !running
  terminalStopButton.disabled = !running
  const selected = terminalSession || terminalSelectedShell()
  terminalShellBadge.textContent = selected?.shellLabel || selected?.label || (terminalCapabilities.pty ? 'Not started' : 'PTY unavailable')
  terminalWorkspace.textContent = terminalSession?.cwd || terminalPreferences.workspace || ''
  terminalWorkspace.title = terminalSession?.cwd || terminalPreferences.workspace || 'Current Harness workspace'
}

function showTerminalStatus(message, isError = false) {
  terminalStatus.textContent = String(message || '')
  terminalStatus.style.color = isError ? '#e56b6f' : ''
}

function ensureTerminalEmulator() {
  if (terminalEmulator) return true
  const TerminalCtor = window.Terminal
  const FitAddonCtor = window.FitAddon?.FitAddon
  if (typeof TerminalCtor !== 'function' || typeof FitAddonCtor !== 'function') {
    terminalEmpty.classList.remove('hidden')
    terminalEmpty.textContent = 'Terminal display component failed to load. Restart Harness Desktop.'
    showTerminalStatus('xterm.js component failed to load', true)
    terminalStartButton.disabled = true
    return false
  }
  terminalEmulator = new TerminalCtor({
    cursorBlink: true,
    cursorStyle: 'bar',
    fontFamily: 'Cascadia Mono, Consolas, ui-monospace, monospace',
    fontSize: 12,
    lineHeight: 1.22,
    scrollback: 8000,
    convertEol: false,
    theme: {
      background: '#111318', foreground: '#e5e7eb', cursor: '#9bb3ff', cursorAccent: '#111318',
      selectionBackground: '#315efb66', black: '#17191f', red: '#e56b6f', green: '#7ccf91', yellow: '#e8c878',
      blue: '#83a8ff', magenta: '#c391f3', cyan: '#78c7d2', white: '#e5e7eb', brightBlack: '#717784'
    }
  })
  terminalFitAddon = new FitAddonCtor()
  terminalEmulator.loadAddon(terminalFitAddon)
  terminalEmulator.open(terminalHost)
  terminalEmulator.onData(data => {
    if (!terminalSession?.running) return
    api.writeTerminal(terminalSession.id, data).catch(error => {
      if (terminalWriteErrorShown) return
      terminalWriteErrorShown = true
      showTerminalStatus(`Terminal input failed: ${error.message}`, true)
    })
  })
  terminalEmulator.onResize(({ cols, rows }) => {
    if (!terminalSession?.running) return
    api.resizeTerminal(terminalSession.id, cols, rows).catch(() => {})
  })
  return true
}

function fitIntegratedTerminal() {
  if (!terminalEmulator || !document.body.classList.contains('terminal-panel-open')) return
  cancelAnimationFrame(terminalResizeFrame)
  terminalResizeFrame = requestAnimationFrame(() => {
    try { terminalFitAddon?.fit() } catch {}
  })
}

function openIntegratedTerminal({ focus = true } = {}) {
  document.body.classList.add('terminal-panel-open')
  terminalPanel.setAttribute('aria-hidden', 'false')
  ensureTerminalEmulator()
  fitIntegratedTerminal()
  if (focus) requestAnimationFrame(() => terminalEmulator?.focus())
}

function closeIntegratedTerminal() {
  document.body.classList.remove('terminal-panel-open')
  terminalPanel.setAttribute('aria-hidden', 'true')
  runtimeView.focus()
}

function toggleIntegratedTerminal() {
  if (document.body.classList.contains('terminal-panel-open')) closeIntegratedTerminal()
  else openIntegratedTerminal()
}

function applyTerminalEvent(event, allowBuffer = true) {
  if (!event?.terminalId) return
  if (!terminalSession || event.terminalId !== terminalSession.id) {
    if (allowBuffer && terminalStarting) terminalEventBacklog.push(event)
    return
  }
  if (event.stream === 'stdout' || event.stream === 'stderr' || event.stream === 'error') {
    terminalEmulator?.write(String(event.text ?? ''))
    if (event.stream === 'error') showTerminalStatus(String(event.text || 'Terminal process error'), true)
    return
  }
  if (event.stream === 'exit') {
    terminalEmulator?.write(String(event.text ?? ''))
    terminalSession = { ...terminalSession, running: false }
    showTerminalStatus(`Terminal exited（code=${event.code ?? '-'}）`)
    updateTerminalControls()
  }
}

async function startIntegratedTerminal() {
  openIntegratedTerminal({ focus: false })
  if (!ensureTerminalEmulator() || terminalStarting || terminalCapabilities.pty !== true) return
  terminalStarting = true
  terminalWriteErrorShown = false
  terminalEventBacklog.length = 0
  updateTerminalControls()
  try {
    if (terminalSession?.running) await api.stopTerminal(terminalSession.id).catch(() => {})
    terminalSession = null
    terminalEmulator.reset()
    terminalEmpty.classList.add('hidden')
    fitIntegratedTerminal()
    showTerminalStatus('Starting terminal…')
    const result = await api.startTerminal({
      shellId: terminalPreferences.shellId || undefined,
      cols: terminalEmulator.cols,
      rows: terminalEmulator.rows
    })
    terminalSession = { ...result, running: true }
    showTerminalStatus(`${result.shellLabel} started in the current workspace`)
    updateTerminalControls()
    for (const event of terminalEventBacklog.splice(0)) applyTerminalEvent(event, false)
    requestAnimationFrame(() => terminalEmulator.focus())
  } catch (error) {
    terminalEmpty.classList.remove('hidden')
    terminalEmpty.textContent = `Failed to start terminal: ${error.message}`
    showTerminalStatus(`Failed to start terminal: ${error.message}`, true)
  } finally {
    terminalStarting = false
    updateTerminalControls()
  }
}

async function stopIntegratedTerminal() {
  if (!terminalSession?.running) return
  const current = terminalSession
  try {
    await api.stopTerminal(current.id)
    if (terminalSession?.id === current.id) terminalSession = { ...current, running: false }
    terminalEmulator?.writeln('\r\n[terminal stopped]')
    showTerminalStatus('Terminal stopped')
  } catch (error) {
    showTerminalStatus(`Failed to stop: ${error.message}`, true)
  }
  updateTerminalControls()
}

function interruptIntegratedTerminal() {
  if (!terminalSession?.running) return
  api.writeTerminal(terminalSession.id, '\x03').catch(error => showTerminalStatus(`Interrupt failed: ${error.message}`, true))
  terminalEmulator?.focus()
}

async function hydrateIntegratedTerminal() {
  try {
    const [preferences, capabilities, terminals] = await Promise.all([
      api.getTerminalPreferences(),
      api.getTerminalCapabilities(),
      api.listTerminals()
    ])
    terminalPreferences = { shellId: preferences?.shellId || null, workspace: preferences?.workspace || '' }
    terminalCapabilities = capabilities || terminalCapabilities
    const active = Array.isArray(terminals) ? terminals.find(item => item.running) : null
    if (active) terminalSession = active
    const selected = terminalSelectedShell()
    showTerminalStatus(terminalCapabilities.pty
      ? `${selected?.label || 'Default shell'} Ready`
      : 'PTY backend is unavailable. Repair the desktop components.', terminalCapabilities.pty !== true)
    updateTerminalControls()
    await publishTerminalSettingsState()
  } catch (error) {
    showTerminalStatus(`Terminal capability check failed: ${error.message}`, true)
    terminalStartButton.disabled = true
  }
}

function beginTerminalResize(event) {
  if (event.button !== 0 && event.type !== 'keydown') return
  if (event.type === 'keydown') {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return
    event.preventDefault()
    const current = terminalPanel.getBoundingClientRect().height
    const next = Math.max(160, Math.min(window.innerHeight * .72, current + (event.key === 'ArrowUp' ? 24 : -24)))
    document.documentElement.style.setProperty('--terminal-panel-height', `${Math.round(next)}px`)
    fitIntegratedTerminal()
    return
  }
  event.preventDefault()
  const startY = event.clientY
  const startHeight = terminalPanel.getBoundingClientRect().height
  const onMove = moveEvent => {
    const next = Math.max(160, Math.min(window.innerHeight * .72, startHeight - (moveEvent.clientY - startY)))
    document.documentElement.style.setProperty('--terminal-panel-height', `${Math.round(next)}px`)
    fitIntegratedTerminal()
  }
  const onUp = () => {
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerup', onUp)
  }
  document.addEventListener('pointermove', onMove)
  document.addEventListener('pointerup', onUp, { once: true })
}

function officialSettingsBootstrap() {
  if (window.__HARNESS_DESKTOP_UPDATE_INSTALLED__) return
  window.__HARNESS_DESKTOP_UPDATE_INSTALLED__ = true

  const style = document.createElement('style')
  style.dataset.harnessDesktop = 'updates'
  style.textContent = `
    [role="dialog"][aria-modal="true"][data-hd-settings-layout="true"] { width:min(1120px,calc(100vw - 56px)); height:min(820px,calc(100vh - 48px)); border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 82%,transparent); background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 96%,transparent); box-shadow:0 24px 80px rgba(24,55,66,.18); }
    [data-hd-settings-layout="true"] > nav { width:216px; gap:20px; padding:24px 14px 18px; border-right:1px solid var(--dsw-alias-border-l2); background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent); }
    [data-hd-settings-layout="true"] > nav > :first-child { padding:0 14px 2px; font-size:18px; font-weight:650; letter-spacing:.01em; }
    [data-hd-settings-layout="true"] > nav button { min-height:42px; height:auto; border-radius:12px; padding:10px 14px; }
    [data-hd-settings-layout="true"] > nav button[aria-current="true"] { box-shadow:inset 3px 0 0 color-mix(in srgb,var(--dsw-alias-brand-primary,#178f84) 88%,transparent); }
    [data-hd-settings-layout="true"] [data-hd-settings-content="true"] { background:linear-gradient(145deg,color-mix(in srgb,var(--dsw-alias-bg-layer-2) 96%,#dff8f3 4%),var(--dsw-alias-bg-layer-2) 62%); }
    [data-hd-settings-layout="true"] [data-hd-settings-options="true"] { padding:8px 32px 32px; }
    [data-hd-settings-layout="true"] [data-slot="settings.general.item"] > * { box-sizing:border-box; margin:0 0 10px; padding:16px 18px; border:1px solid var(--dsw-alias-border-l2); border-radius:16px; background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 92%,transparent); box-shadow:0 5px 18px rgba(43,81,91,.045); }
    [data-hd-settings-layout="true"] [data-slot="settings.general.item"] > :last-child { margin-bottom:0; }
    [data-hd-settings-layout="true"] [data-slot="settings.general.item"] > * > :last-child { border-bottom:0; }
    @media (max-width:860px) {
      [role="dialog"][aria-modal="true"][data-hd-settings-layout="true"] { width:calc(100vw - 24px); height:calc(100vh - 24px); border-radius:18px; }
      [data-hd-settings-layout="true"] > nav { width:176px; padding-inline:10px; }
      [data-hd-settings-layout="true"] [data-hd-settings-options="true"] { padding:6px 18px 22px; }
    }
    #harness-desktop-version-button { position:fixed; z-index:9997; right:9px; bottom:1px; display:inline-flex; align-items:center; gap:4px; min-height:22px; border:0; border-radius:4px; padding:2px 4px; color:var(--dsw-alias-label-tertiary,#7b8494); background:transparent; box-shadow:none; font:500 12px/18px ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace; cursor:pointer; opacity:.88; }
    #harness-desktop-version-button[data-pending="true"] { color:var(--dsw-alias-brand-primary,#315efb); font-weight:600; opacity:1; }
    #harness-desktop-version-button:hover { color:var(--dsw-alias-brand-primary,#315efb); background:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 7%,transparent); text-decoration:underline; text-underline-offset:2px; }
    #harness-desktop-version-button:focus-visible, #harness-desktop-update-center button:focus-visible { outline:2px solid var(--dsw-alias-brand-primary,#315efb); outline-offset:2px; }
    .hd-update-count[hidden] { display:none; }
    #harness-desktop-update-center { position:fixed; z-index:9998; inset:0; display:grid; place-items:center; box-sizing:border-box; padding:28px; color:var(--dsw-alias-label-primary,#20242b); background:rgba(12,20,28,.38); backdrop-filter:blur(5px); }
    #harness-desktop-update-center[hidden] { display:none; }
    .hd-update-center-dialog { display:flex; flex-direction:column; box-sizing:border-box; width:min(760px,calc(100vw - 40px)); max-height:min(760px,calc(100vh - 40px)); overflow:hidden; border:1px solid var(--dsw-alias-border-l2,#d5d9df); border-radius:18px; background:var(--dsw-alias-bg-layer-2,#f7f8fa); box-shadow:0 24px 70px rgba(0,0,0,.28); }
    .hd-update-center-head { display:flex; align-items:flex-start; justify-content:space-between; gap:18px; padding:20px 22px 16px; border-bottom:1px solid var(--dsw-alias-border-l2,#d5d9df); background:var(--dsw-alias-bg-layer-1,#fff); }
    .hd-update-center-head h2 { margin:0; font-size:20px; line-height:1.3; }
    .hd-update-center-head p { margin:5px 0 0; color:var(--dsw-alias-label-secondary,#667085); font-size:12px; }
    .hd-update-center-head button { flex:none; width:32px; height:32px; border:0; border-radius:8px; padding:0; color:var(--dsw-alias-label-secondary,#667085); background:transparent; font-size:22px; cursor:pointer; }
    .hd-update-center-head button:hover { background:var(--dsw-alias-interactive-bg-hover,#eef1f5); }
    .hd-update-center-toolbar { display:flex; align-items:center; flex-wrap:wrap; gap:10px 16px; padding:12px 22px; border-bottom:1px solid var(--dsw-alias-border-l2,#d5d9df); background:var(--dsw-alias-bg-layer-1,#fff); }
    .hd-update-center-toolbar button, .hd-update-item-actions button { min-height:36px; border:1px solid var(--dsw-alias-border-l2,#d5d9df); border-radius:9px; padding:0 13px; color:inherit; background:var(--dsw-alias-bg-layer-2,#f7f8fa); font:inherit; font-size:12px; cursor:pointer; }
    .hd-update-center-toolbar button:hover:not(:disabled), .hd-update-item-actions button:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover,#eef1f5); }
    .hd-update-center-toolbar button:disabled, .hd-update-item-actions button:disabled { cursor:wait; opacity:.58; }
    .hd-update-check-mode { display:inline-flex; align-items:center; gap:6px; min-height:24px; color:var(--dsw-alias-label-secondary,#667085); font-size:11px; line-height:1.35; }
    .hd-update-check-mode::before { content:''; box-sizing:border-box; width:8px; height:8px; border:2px solid color-mix(in srgb,#138a57 28%,transparent); border-radius:50%; background:#138a57; }
    .hd-update-items { display:grid; gap:12px; overflow:auto; padding:16px 22px 22px; }
    .hd-update-empty { border:1px dashed var(--dsw-alias-border-l2,#d5d9df); border-radius:12px; padding:28px 18px; color:var(--dsw-alias-label-secondary,#667085); background:var(--dsw-alias-bg-layer-1,#fff); text-align:center; font-size:13px; }
    .hd-update-item { display:grid; gap:9px; border:1px solid var(--dsw-alias-border-l2,#d5d9df); border-radius:13px; padding:14px 15px; background:var(--dsw-alias-bg-layer-1,#fff); }
    .hd-update-item[data-actionable="true"] { border-color:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 42%,var(--dsw-alias-border-l2,#d5d9df)); }
    .hd-update-item-head { display:flex; align-items:flex-start; justify-content:space-between; gap:14px; }
    .hd-update-item-title { min-width:0; }
    .hd-update-item-title strong { display:block; font-size:14px; line-height:1.45; overflow-wrap:anywhere; }
    .hd-update-item-title span { display:block; margin-top:2px; color:var(--dsw-alias-label-secondary,#667085); font-size:11px; }
    .hd-update-item-badges { display:flex; flex:none; flex-wrap:wrap; justify-content:flex-end; gap:5px; }
    .hd-update-badge { border:1px solid var(--dsw-alias-border-l2,#d5d9df); border-radius:999px; padding:2px 7px; color:var(--dsw-alias-label-secondary,#667085); background:var(--dsw-alias-bg-layer-2,#f7f8fa); font-size:10px; }
    .hd-update-badge[data-signed="true"] { color:#138a57; border-color:color-mix(in srgb,#138a57 45%,transparent); }
    .hd-update-summary { margin:0; color:var(--dsw-alias-label-secondary,#667085); font-size:12px; line-height:1.6; white-space:pre-wrap; overflow-wrap:anywhere; }
    .hd-update-detail-block { display:grid; gap:5px; }
    .hd-update-detail-list { display:grid; gap:5px; margin:0; padding-left:18px; color:var(--dsw-alias-label-primary,#20242b); font-size:12px; line-height:1.55; }
    .hd-update-detail-list li { padding-left:2px; overflow-wrap:anywhere; }
    .hd-update-meta { display:flex; flex-wrap:wrap; gap:6px 14px; color:var(--dsw-alias-label-tertiary,#7b8494); font-size:10px; }
    .hd-update-item-actions { display:flex; justify-content:flex-end; flex-wrap:wrap; gap:8px; }
    .hd-update-item-actions .hd-update-apply { border-color:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 62%,var(--dsw-alias-border-l2,#d5d9df)); color:var(--dsw-alias-label-primary,#20242b); background:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 14%,var(--dsw-alias-bg-layer-1,#fff)); font-weight:650; }
    .hd-update-item-actions .hd-update-apply:hover:not(:disabled) { border-color:var(--dsw-alias-brand-primary,#315efb); background:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 22%,var(--dsw-alias-bg-layer-1,#fff)); }
    .hd-update-progress { display:grid; gap:8px; border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 26%,var(--dsw-alias-border-l2,#d5d9df)); border-radius:10px; padding:10px 11px; background:color-mix(in srgb,var(--dsw-alias-brand-primary,#315efb) 5%,var(--dsw-alias-bg-layer-2,#f7f8fa)); }
    .hd-update-progress[data-phase="error"] { border-color:color-mix(in srgb,#d92d20 45%,var(--dsw-alias-border-l2,#d5d9df)); background:color-mix(in srgb,#d92d20 5%,var(--dsw-alias-bg-layer-2,#f7f8fa)); }
    .hd-update-progress-head { display:flex; justify-content:space-between; gap:12px; color:var(--dsw-alias-label-primary,#20242b); font-size:11px; line-height:1.45; }
    .hd-update-progress-head span:last-child { flex:none; color:var(--dsw-alias-label-secondary,#667085); }
    .hd-update-progress-steps { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; margin:0; padding:0; list-style:none; }
    .hd-update-progress-steps li { display:flex; align-items:center; gap:5px; min-width:0; color:var(--dsw-alias-label-tertiary,#7b8494); font-size:10px; white-space:nowrap; }
    .hd-update-progress-steps li::before { content:''; box-sizing:border-box; flex:none; width:8px; height:8px; border:1px solid currentColor; border-radius:50%; background:transparent; }
    .hd-update-progress-steps li[data-state="complete"], .hd-update-progress-steps li[data-state="current"] { color:var(--dsw-alias-brand-primary,#315efb); }
    .hd-update-progress-steps li[data-state="complete"]::before { border-color:var(--dsw-alias-brand-primary,#315efb); background:var(--dsw-alias-brand-primary,#315efb); }
    .hd-update-progress-steps li[data-state="current"]::before { border-width:2px; }
    .hd-update-progress-steps li[data-state="error"] { color:#d92d20; }
    .hd-update-progress progress { display:block; width:100%; height:7px; border:0; accent-color:var(--dsw-alias-brand-primary,#315efb); }
    .hd-update-progress-detail { margin:0; color:var(--dsw-alias-label-secondary,#667085); font-size:10px; line-height:1.45; overflow-wrap:anywhere; }
    @media (max-width:640px) { #harness-desktop-version-button { right:5px; bottom:1px; } #harness-desktop-update-center { padding:10px; } .hd-update-center-dialog { width:100%; max-height:100%; border-radius:14px; } .hd-update-center-head, .hd-update-center-toolbar, .hd-update-items { padding-left:14px; padding-right:14px; } .hd-update-item-head { flex-direction:column; } .hd-update-item-badges { justify-content:flex-start; } }
    @media (prefers-reduced-motion:reduce) { #harness-desktop-version-button, #harness-desktop-update-center { transition:none; } }
    #harness-desktop-mobile-sync-entry { position:fixed; z-index:18; box-sizing:border-box; display:inline-flex; align-items:center; justify-content:flex-start; gap:8px; width:112px!important; min-width:112px; height:42px!important; min-height:42px; margin:0!important; border:0; border-radius:12px!important; padding:0 12px!important; color:var(--dsw-alias-label-secondary,#667085); background:transparent; font:inherit; font-size:13px; font-weight:500; white-space:nowrap; cursor:pointer; pointer-events:auto; touch-action:manipulation; app-region:no-drag; -webkit-app-region:no-drag; }
    [data-hd-mobile-entry-anchor="expanded"] { margin-right:120px!important; }
    #harness-desktop-mobile-sync-entry[hidden] { display:none!important; }
    #harness-desktop-mobile-sync-entry:hover { color:var(--dsw-alias-label-primary,#20242b); background:var(--dsw-alias-interactive-bg-hover,#eef1f5); }
    #harness-desktop-mobile-sync-entry:focus-visible { outline:2px solid var(--dsw-alias-brand-primary,#315efb); outline-offset:2px; }
    #harness-desktop-mobile-sync-entry svg { width:18px; height:18px; flex:none; pointer-events:none; }
    #harness-desktop-mobile-sync-entry .hd-mobile-entry-label { overflow:hidden; text-overflow:ellipsis; pointer-events:none; }
    #harness-desktop-mobile-sync-entry .hd-mobile-entry-dot { position:absolute; right:7px; top:7px; box-sizing:border-box; width:7px; height:7px; border:2px solid var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-layer-1,#fff)); border-radius:50%; background:var(--dsw-alias-label-tertiary,#98a2b3); pointer-events:none; }
    #harness-desktop-mobile-sync-entry[data-state="waiting"] .hd-mobile-entry-dot { background:#e98a15; }
    #harness-desktop-mobile-sync-entry[data-state="connected"] .hd-mobile-entry-dot { background:#16a36a; }
    #harness-desktop-mobile-sync-entry[data-hd-mobile-compact="true"] { justify-content:center; gap:0; width:36px!important; min-width:36px; height:36px!important; min-height:36px; border-radius:50%!important; padding:0!important; }
    #harness-desktop-mobile-sync-entry[data-hd-mobile-compact="true"] .hd-mobile-entry-label { display:none; }
    #harness-desktop-mobile-sync-entry[data-hd-mobile-compact="true"] .hd-mobile-entry-dot { right:4px; top:4px; }
    #harness-desktop-mobile-sync-tooltip { position:fixed; z-index:19; box-sizing:border-box; width:max-content; max-width:min(260px,calc(100vw - 20px)); border:1px solid var(--dsw-alias-border-l2,#d5d9df); border-radius:10px; padding:9px 11px; color:var(--dsw-alias-label-primary,#20242b); background:var(--dsw-alias-bg-layer-1,#fff); box-shadow:0 10px 28px rgba(0,0,0,.2); pointer-events:none; }
    #harness-desktop-mobile-sync-tooltip[hidden] { display:none; }
    #harness-desktop-mobile-sync-tooltip strong, #harness-desktop-mobile-sync-tooltip span { display:block; }
    #harness-desktop-mobile-sync-tooltip strong { font-size:12px; font-weight:600; line-height:18px; }
    #harness-desktop-mobile-sync-tooltip span { margin-top:2px; color:var(--dsw-alias-label-secondary,#667085); font-size:11px; line-height:16px; }
    @media (prefers-reduced-motion:reduce) { #harness-desktop-mobile-sync-entry { transition:none; } }
    #harness-desktop-git-row { box-sizing:border-box; margin-top:10px; padding:16px 18px; border:1px solid var(--dsw-alias-border-l2); border-radius:16px; color:var(--dsw-alias-label-primary); background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 92%,transparent); box-shadow:0 5px 18px rgba(43,81,91,.045); }
    #harness-desktop-git-row .hd-git-compact { display:flex; align-items:center; justify-content:space-between; gap:14px; }
    #harness-desktop-git-row .hd-git-disclosure { display:flex; flex:1 1 auto; align-items:center; justify-content:space-between; gap:12px; min-width:0; min-height:44px; border-radius:10px; padding:0; background:transparent; text-align:left; }
    #harness-desktop-git-row .hd-git-disclosure:hover { background:transparent; }
    #harness-desktop-git-row .hd-git-disclosure:focus-visible { outline:2px solid var(--dsw-alias-brand-primary,#315efb); outline-offset:4px; }
    #harness-desktop-git-row .hd-git-copy { display:block; min-width:0; }
    #harness-desktop-git-row .hd-git-title { display:block; font-size:14px; line-height:22px; }
    #harness-desktop-git-row .hd-git-summary { display:block; overflow:hidden; margin-top:4px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; text-overflow:ellipsis; white-space:nowrap; }
    #harness-desktop-git-row .hd-git-chevron { flex:none; color:var(--dsw-alias-label-tertiary); font-size:16px; line-height:1; transition:transform .16s ease; }
    #harness-desktop-git-row .hd-git-disclosure[aria-expanded="true"] .hd-git-chevron { transform:rotate(180deg); }
    #harness-desktop-git-row button { box-sizing:border-box; min-height:34px; border:0; border-radius:17px; padding:6px 14px; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-module-platform); font:inherit; font-size:13px; cursor:pointer; }
    #harness-desktop-git-row button:hover { background:var(--dsw-alias-interactive-bg-hover); }
    #harness-desktop-git-row button:disabled { cursor:wait; opacity:.55; }
    #harness-desktop-git-row .hd-git-switch { position:relative; flex:none; width:42px; min-width:42px; height:24px; min-height:24px; border-radius:12px; background:var(--dsw-alias-bg-module-platform); }
    #harness-desktop-git-row .hd-git-switch::after { content:''; position:absolute; left:3px; top:3px; width:18px; height:18px; border-radius:50%; background:var(--dsw-alias-label-tertiary); transition:transform .16s ease,background .16s ease; }
    #harness-desktop-git-row .hd-git-switch[aria-checked="true"] { background:var(--dsw-alias-brand-primary,#315efb); }
    #harness-desktop-git-row .hd-git-switch[aria-checked="true"]::after { background:#fff; transform:translateX(18px); }
    #harness-desktop-git-row .hd-git-details { margin-top:14px; border-top:1px solid var(--dsw-alias-border-l2); padding-top:14px; }
    #harness-desktop-git-row .hd-git-details[hidden] { display:none; }
    #harness-desktop-git-row .hd-git-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:12px; }
    #harness-desktop-git-row .hd-git-lines { display:grid; gap:6px; }
    #harness-desktop-git-row .hd-git-line { display:flex; justify-content:space-between; gap:12px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; }
    #harness-desktop-git-row .hd-git-line strong { color:var(--dsw-alias-label-primary); font-weight:400; text-align:right; }
    #harness-desktop-git-row .hd-git-note { margin-top:12px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; }
    #harness-desktop-terminal-row { box-sizing:border-box; display:flex; align-items:center; justify-content:space-between; gap:24px; margin-top:24px; padding:8px 0; color:var(--dsw-alias-label-primary); }
    #harness-desktop-terminal-row .hd-terminal-copy { min-width:0; }
    #harness-desktop-terminal-row .hd-terminal-title { font-size:14px; line-height:22px; }
    #harness-desktop-terminal-row .hd-terminal-status { overflow:hidden; margin-top:3px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; text-overflow:ellipsis; white-space:nowrap; }
    #harness-desktop-terminal-row select { box-sizing:border-box; flex:none; min-width:184px; min-height:34px; border:1px solid var(--dsw-alias-border-l2); border-radius:7px; padding:0 32px 0 10px; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-layer-2); font:inherit; font-size:13px; cursor:pointer; }
    #harness-desktop-terminal-row select:disabled { cursor:not-allowed; opacity:.55; }
  `
  document.head.appendChild(style)

  const setText = (element, value) => {
    if (element && element.textContent !== value) element.textContent = value
  }

  const request = (action, values = {}) => {
    const query = new URLSearchParams(values).toString()
    location.href = `harness-desktop://${action}/${query ? `?${query}` : ''}`
  }

  const createTextNode = (tag, className, text) => {
    const element = document.createElement(tag)
    if (className) element.className = className
    element.textContent = String(text || '')
    return element
  }

  const updateKindLabel = kind => ({ desktop: 'Desktop', component: 'Component', harness: 'Component', pr: 'PR preview', preview: 'PR preview', 'pr-preview': 'PR preview' })[kind] || 'Update'
  const updateSourceLabel = source => source === 'github' ? 'GitHub fallback' : source === 'cnb' ? 'CNB preferred' : String(source || 'Official source')
  const updateStatusLabel = status => ({
    available: 'Update available', ready: 'Ready to apply', active: 'Active', expired: 'Expired',
    disabled: 'Disabled', 'up-to-date': 'Up to date', error: 'Check failed', installing: 'Updating',
    current: 'Up to date', installed: 'Installed', completed: 'Completed', invalid: 'Invalid', unavailable: 'Unavailable'
  })[status] || 'Unknown status'
  const terminalUpdateStatuses = new Set(['current', 'installed', 'completed', 'expired', 'invalid', 'unavailable', 'disabled', 'up-to-date', 'active'])
  const shouldDisplayUpdateItem = item => item && !(['desktop', 'component', 'harness'].includes(item.kind) && ['up-to-date', 'disabled'].includes(item.status))

  const normalizeUpdateItem = value => {
    if (!value || typeof value !== 'object') return null
    const expiresAt = String(value.expiresAt || '').trim()
    const expires = expiresAt ? Date.parse(expiresAt) : NaN
    const expired = Number.isFinite(expires) && expires <= Date.now()
    const status = expired ? 'expired' : String(value.status || 'available').trim()
    return {
      id: String(value.id || '').trim(),
      kind: String(value.kind || 'component').trim(),
      version: String(value.version || '').trim(),
      title: String(value.title || '').trim(),
      summary: String(value.summary || '').trim(),
      details: Array.isArray(value.details) ? value.details.slice(0, 8).map(detail => String(detail || '').trim().slice(0, 600)).filter(Boolean) : [],
      source: String(value.source || '').trim(),
      signed: value.signed === true,
      actionable: value.actionable === true && !terminalUpdateStatuses.has(status),
      status,
      pr: value.pr && typeof value.pr === 'object' ? {
        number: Number.isFinite(Number(value.pr.number)) ? Number(value.pr.number) : null,
        title: String(value.pr.title || '').trim()
      } : null,
      expiresAt: expiresAt
    }
  }

  const previewProgressPhases = new Set(['prepare', 'download', 'verify', 'commit', 'ready', 'apply', 'restart', 'error'])
  const previewProgressSteps = ['Download', 'Verify', 'Install', 'Restart']

  const normalizePreviewProgress = value => {
    if (!value || typeof value !== 'object') return null
    const phase = previewProgressPhases.has(value.phase) ? value.phase : 'prepare'
    return {
      phase,
      failedPhase: previewProgressPhases.has(value.failedPhase) ? value.failedPhase : '',
      candidateId: String(value.candidateId || '').trim(),
      releaseVersion: String(value.releaseVersion || '').trim(),
      component: String(value.component || '').trim(),
      index: Number.isSafeInteger(Number(value.index)) ? Number(value.index) : 0,
      totalComponents: Math.max(0, Number.parseInt(value.totalComponents, 10) || 0),
      received: Math.max(0, Number(value.received) || 0),
      total: Math.max(0, Number(value.total) || 0),
      message: String(value.message || '').trim().slice(0, 1000)
    }
  }

  const formatUpdateBytes = value => {
    let amount = Math.max(0, Number(value) || 0)
    const units = ['B', 'KB', 'MB', 'GB']
    let unit = 0
    while (amount >= 1024 && unit < units.length - 1) { amount /= 1024; unit += 1 }
    return `${amount >= 10 || unit === 0 ? amount.toFixed(0) : amount.toFixed(1)} ${units[unit]}`
  }

  const previewProgressMessage = progress => {
    if (!progress) return ''
    if (progress.phase === 'error') return progress.message || 'Preview update failed. You can retry.'
    if (progress.phase === 'prepare') return 'Verifying preview manifest and signature…'
    if (progress.phase === 'download') return `Downloading${progress.component ? ` ${progress.component}` : ' preview component'}…`
    if (progress.phase === 'verify') return `Verifying${progress.component ? ` ${progress.component}` : ' downloaded content'}…`
    if (progress.phase === 'commit') return `Installing${progress.component ? ` ${progress.component}` : ' preview component'}…`
    if (progress.phase === 'ready') return 'Download, verification, and installation are complete. Preparing to switch versions…'
    if (progress.phase === 'apply') return 'Atomically switching preview components…'
    if (progress.phase === 'restart') return 'Restarting and running health checks. The update will roll back automatically if this fails…'
    return 'Processing preview update…'
  }

  const previewProgressForItem = (item, progress) => {
    if (!progress || !['pr', 'preview', 'pr-preview'].includes(item.kind)) return null
    if (progress.candidateId && progress.candidateId === item.id) return progress
    if (progress.releaseVersion && progress.releaseVersion === item.version) return progress
    return null
  }

  const paintPreviewProgress = (card, progress) => {
    const action = card.querySelector('[data-hd-update-action]')
    let region = card.querySelector('[data-hd-pr-progress]')
    if (!progress) {
      region?.remove()
      card.removeAttribute('aria-busy')
      if (action) {
        action.disabled = false
        setText(action, action.dataset.defaultLabel || 'Update now')
      }
      return false
    }

    const phaseForStep = progress.phase === 'error' ? (progress.failedPhase || 'prepare') : progress.phase
    const stepIndex = ({ prepare: 0, download: 0, verify: 1, commit: 2, ready: 2, apply: 2, restart: 3 })[phaseForStep] ?? 0
    const busy = progress.phase !== 'error'
    const determinate = progress.phase === 'download' && progress.total > 0
    const percent = determinate ? Math.max(0, Math.min(100, Math.round(progress.received / progress.total * 100))) : null
    const message = previewProgressMessage(progress)
    const componentPosition = progress.totalComponents > 0
      ? `Component ${Math.min(progress.totalComponents, progress.index + 1)}/${progress.totalComponents}`
      : ''
    const bytePosition = determinate ? `${formatUpdateBytes(progress.received)} / ${formatUpdateBytes(progress.total)}` : ''

    if (!region) {
      region = document.createElement('div')
      region.dataset.hdPrProgress = ''
      region.className = 'hd-update-progress'
      region.setAttribute('role', 'status')
      region.setAttribute('aria-live', 'polite')
      region.setAttribute('aria-atomic', 'true')
      const actions = card.querySelector('.hd-update-item-actions')
      card.insertBefore(region, actions || null)
    }
    region.dataset.phase = progress.phase
    const head = document.createElement('div')
    head.className = 'hd-update-progress-head'
    head.append(createTextNode('strong', '', message), createTextNode('span', '', percent === null ? componentPosition : `${percent}%`))
    const steps = document.createElement('ol')
    steps.className = 'hd-update-progress-steps'
    steps.setAttribute('aria-label', 'Preview update stage')
    steps.append(...previewProgressSteps.map((label, index) => {
      const step = createTextNode('li', '', label)
      step.dataset.state = index < stepIndex ? 'complete' : index === stepIndex ? (progress.phase === 'error' ? 'error' : 'current') : 'pending'
      return step
    }))
    const meter = document.createElement('progress')
    meter.max = 100
    if (percent !== null) meter.value = percent
    meter.setAttribute('aria-label', message)
    const detail = createTextNode('p', 'hd-update-progress-detail', [componentPosition, bytePosition].filter(Boolean).join(' · ') || (busy ? 'Keep the app open. It will restart automatically when finished.' : 'Check your network and retry. Invalid downloaded content will not be applied.'))
    region.replaceChildren(head, steps, meter, detail)
    card.setAttribute('aria-busy', String(busy))
    if (action) {
      action.disabled = busy
      setText(action, progress.phase === 'error' ? 'Retry update' : 'Update in progress…')
    }
    return busy
  }

  const installProgressPhases = new Set(['prepare', 'checksum', 'download', 'verify', 'commit', 'ready', 'apply', 'launch', 'restart', 'current', 'error'])

  const normalizeInstallProgress = value => {
    if (!value || typeof value !== 'object') return null
    const rawKind = String(value.kind || '').trim().toLowerCase()
    const kind = ['components', 'component', 'harness'].includes(rawKind)
      ? 'component'
      : ['desktop', 'installer', 'app'].includes(rawKind)
        ? 'desktop'
        : rawKind
    const phase = installProgressPhases.has(value.phase) ? value.phase : 'prepare'
    return {
      phase,
      failedPhase: installProgressPhases.has(value.failedPhase) ? value.failedPhase : '',
      id: String(value.id || (kind === 'desktop' ? 'desktop' : kind === 'component' ? 'component' : '')).trim(),
      kind,
      version: String(value.version || value.releaseVersion || '').trim(),
      component: String(value.component || '').trim(),
      index: Number.isSafeInteger(Number(value.index)) ? Number(value.index) : 0,
      totalComponents: Math.max(0, Number.parseInt(value.totalComponents, 10) || 0),
      received: Math.max(0, Number(value.received) || 0),
      total: Math.max(0, Number(value.total) || 0),
      message: String(value.message || '').trim().slice(0, 1000)
    }
  }

  const installProgressForItem = (item, progress) => {
    if (!progress || !['desktop', 'component', 'harness'].includes(item.kind)) return null
    if (progress.id && progress.id === item.id) return progress
    const itemKind = item.kind === 'harness' ? 'component' : item.kind
    if (progress.kind && progress.kind === itemKind) return progress
    return null
  }

  const installProgressLabels = item => item.kind === 'desktop'
    ? ['Verify', 'Download', 'Prepare', 'Install']
    : ['Download', 'Verify', 'Install', 'Restart']

  const installProgressMessage = (item, progress) => {
    if (!progress) return ''
    if (progress.phase === 'error') return progress.message || 'Update failed. You can retry.'
    if (progress.phase === 'current') return 'The desktop app is already up to date.'
    if (item.kind === 'desktop') {
      if (['prepare', 'checksum'].includes(progress.phase)) return 'Retrieving and verifying desktop installer checksums…'
      if (progress.phase === 'download') return 'Downloading desktop installer…'
      if (['verify', 'commit'].includes(progress.phase)) return 'Verifying and preparing desktop installer…'
      if (progress.phase === 'ready') return 'Installer downloaded and verified. Waiting for installation confirmation.'
      if (['apply', 'launch'].includes(progress.phase)) return 'Opening the verified desktop installer…'
      if (progress.phase === 'restart') return 'Restarting to complete the desktop update…'
    }
    if (progress.phase === 'prepare') return 'Verifying component update manifest and signature…'
    if (progress.phase === 'download') return `Downloading${progress.component ? ` ${progress.component}` : ' runtime component'}…`
    if (progress.phase === 'verify') return `Verifying${progress.component ? ` ${progress.component}` : ' downloaded content'}…`
    if (progress.phase === 'commit') return `Installing${progress.component ? ` ${progress.component}` : ' runtime component'}…`
    if (progress.phase === 'ready') return 'Components downloaded, verified, and staged. Waiting for confirmation to apply.'
    if (progress.phase === 'apply') return 'Atomically switching runtime components…'
    if (['launch', 'restart'].includes(progress.phase)) return 'Restarting and running component health checks…'
    return 'Processing update…'
  }

  const paintInstallProgress = (card, item, progress) => {
    const action = card.querySelector('[data-hd-update-action]')
    let region = card.querySelector('[data-hd-install-progress]')
    if (!progress) {
      region?.remove()
      card.removeAttribute('aria-busy')
      if (action) {
        action.disabled = false
        setText(action, action.dataset.defaultLabel || 'Update now')
      }
      return false
    }

    const phaseForStep = progress.phase === 'error' ? (progress.failedPhase || 'prepare') : progress.phase
    const desktop = item.kind === 'desktop'
    const stepIndex = desktop
      ? ({ prepare: 0, checksum: 0, download: 1, verify: 2, commit: 2, ready: 2, apply: 3, launch: 3, restart: 3, current: 3 })[phaseForStep] ?? 0
      : ({ prepare: 0, download: 0, checksum: 0, verify: 1, commit: 2, ready: 2, apply: 3, launch: 3, restart: 3, current: 3 })[phaseForStep] ?? 0
    const busy = !['error', 'ready', 'current'].includes(progress.phase)
    const determinate = progress.phase === 'download' && progress.total > 0
    const percent = determinate ? Math.max(0, Math.min(100, Math.round(progress.received / progress.total * 100))) : null
    const message = installProgressMessage(item, progress)
    const componentPosition = progress.totalComponents > 0
      ? `Component ${Math.min(progress.totalComponents, progress.index + 1)}/${progress.totalComponents}`
      : ''
    const bytePosition = determinate ? `${formatUpdateBytes(progress.received)} / ${formatUpdateBytes(progress.total)}` : ''

    if (!region) {
      region = document.createElement('div')
      region.dataset.hdInstallProgress = ''
      region.className = 'hd-update-progress'
      region.setAttribute('role', 'status')
      region.setAttribute('aria-live', 'polite')
      region.setAttribute('aria-atomic', 'true')
      const actions = card.querySelector('.hd-update-item-actions')
      card.insertBefore(region, actions || null)
    }
    region.dataset.phase = progress.phase
    const head = document.createElement('div')
    head.className = 'hd-update-progress-head'
    head.append(createTextNode('strong', '', message), createTextNode('span', '', percent === null ? componentPosition : `${percent}%`))
    const steps = document.createElement('ol')
    steps.className = 'hd-update-progress-steps'
    steps.setAttribute('aria-label', `${updateKindLabel(item.kind)} update stage`)
    steps.append(...installProgressLabels(item).map((label, index) => {
      const step = createTextNode('li', '', label)
      step.dataset.state = index < stepIndex ? 'complete' : index === stepIndex ? (progress.phase === 'error' ? 'error' : 'current') : 'pending'
      return step
    }))
    const meter = document.createElement('progress')
    meter.max = 100
    if (percent !== null) meter.value = percent
    meter.setAttribute('aria-label', message)
    const fallbackDetail = progress.phase === 'error'
      ? 'Check your network and retry. Content that fails verification will not be installed.'
      : progress.phase === 'ready'
        ? 'The update has passed integrity checks and will be applied only after confirmation.'
        : 'Keep the app open. You will still need to confirm installation after the download completes.'
    const detail = createTextNode('p', 'hd-update-progress-detail', [componentPosition, bytePosition].filter(Boolean).join(' · ') || fallbackDetail)
    region.replaceChildren(head, steps, meter, detail)
    card.setAttribute('aria-busy', String(busy))
    if (action) {
      action.disabled = busy
      setText(action, progress.phase === 'error' ? 'Retry update' : busy ? 'Update in progress…' : action.dataset.defaultLabel || 'Confirm and apply')
    }
    return busy
  }

  const closeUpdateCenter = () => {
    const center = document.querySelector('#harness-desktop-update-center')
    const trigger = document.querySelector('#harness-desktop-version-button')
    if (!center || center.hidden) return
    center.hidden = true
    center.setAttribute('aria-hidden', 'true')
    trigger?.setAttribute('aria-expanded', 'false')
    trigger?.focus()
  }

  const buildUpdateItem = item => {
    const card = document.createElement('article')
    card.className = 'hd-update-item'
    card.dataset.id = item.id
    card.dataset.actionable = String(item.actionable)

    const head = document.createElement('div')
    head.className = 'hd-update-item-head'
    const title = document.createElement('div')
    title.className = 'hd-update-item-title'
    title.append(createTextNode('strong', '', item.title || `${updateKindLabel(item.kind)} ${item.version || ''}`.trim()))
    title.append(createTextNode('span', '', [item.version, item.pr?.number ? `PR #${item.pr.number}` : ''].filter(Boolean).join(' · ') || updateKindLabel(item.kind)))
    const badges = document.createElement('div')
    badges.className = 'hd-update-item-badges'
    badges.append(createTextNode('span', 'hd-update-badge', updateKindLabel(item.kind)))
    badges.append(createTextNode('span', 'hd-update-badge', updateSourceLabel(item.source)))
    const signed = createTextNode('span', 'hd-update-badge', item.signed ? 'Signed' : 'Signature not confirmed')
    signed.dataset.signed = String(item.signed)
    badges.append(signed)
    head.append(title, badges)
    card.append(head)

    if (item.details.length) {
      const detailBlock = document.createElement('div')
      detailBlock.className = 'hd-update-detail-block'
      detailBlock.append(createTextNode('p', 'hd-update-summary', item.summary || 'Changes in this update:'))
      const detailList = document.createElement('ul')
      detailList.className = 'hd-update-detail-list'
      detailList.append(...item.details.map(detail => createTextNode('li', '', detail)))
      detailBlock.append(detailList)
      card.append(detailBlock)
    } else if (item.summary) {
      card.append(createTextNode('p', 'hd-update-summary', item.summary))
    }
    const meta = document.createElement('div')
    meta.className = 'hd-update-meta'
    meta.append(createTextNode('span', '', `Status: ${updateStatusLabel(item.status)}`))
    if (item.expiresAt) meta.append(createTextNode('span', '', `Expires: ${new Date(item.expiresAt).toLocaleString('en-US')}`))
    card.append(meta)

    const action = item.status === 'ready' ? 'apply' : item.status === 'available' ? 'install' : null
    if (action && item.actionable && item.signed && item.id) {
      const actions = document.createElement('div')
      actions.className = 'hd-update-item-actions'
      const apply = createTextNode('button', 'hd-update-apply', action === 'apply' ? 'Confirm and apply' : 'Update now')
      apply.type = 'button'
      apply.dataset.hdUpdateAction = action
      apply.dataset.defaultLabel = apply.textContent
      apply.setAttribute('aria-label', `${action === 'apply' ? 'Apply' : 'Update'} ${item.title || item.version || item.id}`)
      apply.addEventListener('click', () => {
        if (apply.disabled) return
        apply.disabled = true
        setText(apply, 'Starting…')
        card.setAttribute('aria-busy', 'true')
        let receipt = card.querySelector('[data-hd-install-progress]')
        if (!receipt) {
          receipt = document.createElement('div')
          receipt.dataset.hdInstallProgress = ''
          receipt.className = 'hd-update-progress'
          receipt.setAttribute('role', 'status')
          receipt.setAttribute('aria-live', 'polite')
          receipt.setAttribute('aria-atomic', 'true')
          card.insertBefore(receipt, actions)
        }
        const receiptHead = document.createElement('div')
        receiptHead.className = 'hd-update-progress-head'
        receiptHead.append(createTextNode('strong', '', 'Click received. Starting secure update…'))
        receipt.replaceChildren(receiptHead)
        request('update-action', { id: item.id, action })
        setTimeout(() => {
          if (!card.isConnected || apply.textContent !== 'Starting…') return
          apply.disabled = false
          setText(apply, 'Retry update')
          card.setAttribute('aria-busy', 'false')
          receipt.dataset.phase = 'error'
          receiptHead.replaceChildren(createTextNode('strong', '', 'No response was received for the update request. Please retry.'))
          receipt.replaceChildren(receiptHead, createTextNode('p', 'hd-update-progress-detail', 'If there is still no response, click “Check now” to refresh the update status.'))
        }, 5000)
      })
      actions.append(apply)
      card.append(actions)
    }
    return card
  }

  const paint = () => {
    const state = window.__HARNESS_DESKTOP_UPDATE_STATE__ || {}
    const trigger = document.querySelector('#harness-desktop-version-button')
    const center = document.querySelector('#harness-desktop-update-center')
    if (!trigger || !center) return
    const pendingCount = Math.max(0, Number.parseInt(state.pendingCount, 10) || 0)
    const displayVersion = String(state.displayVersion || state.app?.currentVersion || 'Current version')
    const versionLabel = displayVersion === 'Current version' ? displayVersion : `v${displayVersion.replace(/^v/iu, '')}`
    setText(trigger.querySelector('[data-hd-version]'), versionLabel)
    const count = trigger.querySelector('[data-hd-pending-count]')
    setText(count, `(+${pendingCount})`)
    count.hidden = pendingCount < 1
    trigger.dataset.pending = String(pendingCount > 0)
    trigger.setAttribute('aria-label', pendingCount > 0 ? `Current version ${displayVersion}; ${pendingCount} update(s) pending` : `Current version ${displayVersion}; no pending updates`)

    const items = Array.isArray(state.items) ? state.items.map(normalizeUpdateItem).filter(shouldDisplayUpdateItem) : []
    const list = center.querySelector('[data-hd-update-items]')
    const itemsSignature = JSON.stringify({ checking: state.checking === true, items })
    if (list.dataset.signature !== itemsSignature) {
      list.dataset.signature = itemsSignature
      list.replaceChildren(...(items.length ? items.map(buildUpdateItem) : [createTextNode('div', 'hd-update-empty', state.checking ? 'Checking for available updates…' : 'Up to date')]))
    }
    const previewProgress = normalizePreviewProgress(state.preview?.progress)
    const installProgress = normalizeInstallProgress(state.installProgress)
    let displayedPreviewProgress = null
    let displayedInstallProgress = null
    let displayedInstallItem = null
    let previewBusy = false
    let installBusy = false
    for (const item of items) {
      const card = [...list.querySelectorAll('.hd-update-item')].find(candidate => candidate.dataset.id === item.id)
      const previewItem = ['pr', 'preview', 'pr-preview'].includes(item.kind)
      if (previewItem) {
        const itemProgress = previewProgressForItem(item, previewProgress)
        if (itemProgress) displayedPreviewProgress = itemProgress
        if (card) previewBusy = paintPreviewProgress(card, itemProgress) || previewBusy
      } else {
        const itemProgress = installProgressForItem(item, installProgress)
        if (itemProgress) {
          displayedInstallProgress = itemProgress
          displayedInstallItem = item
        }
        if (card) installBusy = paintInstallProgress(card, item, itemProgress) || installBusy
      }
    }
    const updateBusy = previewBusy || installBusy
    if (updateBusy) {
      for (const action of list.querySelectorAll('[data-hd-update-action]')) action.disabled = true
    }
    list.setAttribute('aria-busy', String(updateBusy))
    center.querySelector('.hd-update-center-dialog')?.setAttribute('aria-busy', String(updateBusy))
    const summary = state.installError
      ? `Update failed: ${state.installError}`
      : state.checkError
        ? `Check failed：${state.checkError}`
        : displayedPreviewProgress
        ? previewProgressMessage(displayedPreviewProgress)
        : displayedInstallProgress && displayedInstallItem
          ? installProgressMessage(displayedInstallItem, displayedInstallProgress)
          : state.checking
            ? 'Automatically checking desktop, component, and PR preview updates…'
            : pendingCount > 0
              ? `${pendingCount} item(s) pending. Opening the center does not clear notifications.`
              : 'Desktop, component, and PR preview updates are shown here.'
    setText(center.querySelector('[data-hd-update-summary]'), summary)
    const check = center.querySelector('[data-hd-check]')
    check.disabled = Boolean(state.checking || state.installing)
    setText(check, state.checking ? 'Checking…' : 'Check now')
    const lastCheckedAt = Date.parse(String(state.preferences?.lastCheckedAt || ''))
    const checkMode = center.querySelector('[data-hd-check-mode]')
    setText(checkMode, state.checking
      ? 'Checking for updates…'
      : state.checkError
        ? 'Automatic checks enabled · last check failed'
        : Number.isFinite(lastCheckedAt)
          ? `Automatic checks enabled · last checked ${new Date(lastCheckedAt).toLocaleString('en-US')}`
          : 'Automatic checks enabled · checks after startup')
    const activePreview = items.find(item => ['pr', 'preview', 'pr-preview'].includes(item.kind) && item.status === 'active') || null
    const exitPreview = center.querySelector('[data-hd-exit-preview]')
    exitPreview.hidden = !activePreview
    exitPreview.dataset.id = activePreview?.id || ''
  }

  const mountUpdateCenter = () => {
    if (typeof document.querySelectorAll !== 'function' || typeof document.body?.append !== 'function') return
    let trigger = document.querySelector('#harness-desktop-version-button')
    if (!trigger) {
      trigger = document.createElement('button')
      trigger.id = 'harness-desktop-version-button'
      trigger.type = 'button'
      trigger.setAttribute('aria-haspopup', 'dialog')
      trigger.setAttribute('aria-controls', 'harness-desktop-update-center')
      trigger.setAttribute('aria-expanded', 'false')
      const marker = createTextNode('span', 'hd-version-marker', '#')
      marker.setAttribute('aria-hidden', 'true')
      const version = createTextNode('span', '', 'Current version')
      version.dataset.hdVersion = ''
      const count = createTextNode('span', 'hd-update-count', '')
      count.dataset.hdPendingCount = ''
      count.hidden = true
      trigger.append(marker, version, count)
      document.body.append(trigger)
    }
    let center = document.querySelector('#harness-desktop-update-center')
    if (!center) {
      center = document.createElement('section')
      center.id = 'harness-desktop-update-center'
      center.hidden = true
      center.setAttribute('aria-hidden', 'true')
      center.innerHTML = `
        <div class="hd-update-center-dialog" role="dialog" aria-modal="true" aria-labelledby="harnessDesktopUpdateTitle" aria-describedby="harnessDesktopUpdateSummary">
          <header class="hd-update-center-head"><div><h2 id="harnessDesktopUpdateTitle">Update Center</h2><p id="harnessDesktopUpdateSummary" data-hd-update-summary></p></div><button type="button" data-hd-close aria-label="Close Update Center">×</button></header>
          <div class="hd-update-center-toolbar"><button type="button" data-hd-check>Check now</button><span class="hd-update-check-mode" data-hd-check-mode role="status" aria-live="polite">Automatic checks enabled · checks after startup</span><button type="button" data-hd-exit-preview hidden>Exit current preview</button></div>
          <div class="hd-update-items" data-hd-update-items aria-live="polite"></div>
        </div>`
      document.body.append(center)
      center.querySelector('[data-hd-close]').addEventListener('click', closeUpdateCenter)
      center.querySelector('[data-hd-check]').addEventListener('click', () => request('check-updates'))
      center.querySelector('[data-hd-exit-preview]').addEventListener('click', event => {
        const id = event.currentTarget.dataset.id || ''
        if (id) request('update-action', { id, action: 'exit' })
      })
      center.addEventListener('click', event => { if (event.target === center) closeUpdateCenter() })
    }
    if (!trigger.dataset.hdBound) {
      trigger.dataset.hdBound = 'true'
      trigger.addEventListener('click', () => {
        center.hidden = false
        center.setAttribute('aria-hidden', 'false')
        trigger.setAttribute('aria-expanded', 'true')
        center.querySelector('[data-hd-close]')?.focus()
      })
    }
    paint()
  }

  const paintGit = () => {
    const state = window.__HARNESS_DESKTOP_GIT_STATE__ || {}
    const row = document.querySelector('#harness-desktop-git-row')
    if (!row) return
    const git = state.git || {}
    const gcm = state.gcm || {}
    const github = state.github || {}
    const ssh = state.sshAgent || {}
    const preparation = state.preparation || {}
    const gitSource = git.source === 'bundled' ? 'Bundled MinGit' : git.source === 'system' ? 'System Git' : 'Unavailable'
    const ready = Boolean(git.available && gcm.available)
    const canPrepare = preparation.canPrepare === true
    setText(row.querySelector('[data-hd-git-summary]'), state.message || (github.connected ? `GitHub connected · ${gitSource} is ready to use` : ready ? `${gitSource} is ready to use in projects` : canPrepare ? 'The development environment is missing components. You can safely install bundled MinGit here.' : 'No usable Git installation found. The official Windows package includes MinGit.'))
    setText(row.querySelector('[data-hd-git-version]'), git.available ? `${gitSource} ${git.version || ''}`.trim() : (state.preparing ? 'Installing…' : 'Unavailable'))
    setText(row.querySelector('[data-hd-gcm-status]'), gcm.available ? `Git Credential Manager ${gcm.version || ''} · Windows secure credentials` : (state.preparing ? 'Installing…' : 'Unavailable'))
    setText(row.querySelector('[data-hd-ssh-status]'), ssh.available && ssh.clientAvailable ? (ssh.running ? 'Windows OpenSSH + ssh-agent running' : 'Windows OpenSSH ready; ssh-agent is not running') : 'Windows OpenSSH / ssh-agent unavailable')
    const refresh = row.querySelector('[data-hd-git-refresh]')
    const authenticate = row.querySelector('[data-hd-git-auth]')
    refresh.disabled = Boolean(state.loading || state.authenticating || state.preparing)
    authenticate.disabled = Boolean(state.loading || state.authenticating || state.preparing || (!ready && !canPrepare))
    setText(refresh, state.loading ? 'Checking…' : 'Refresh status')
    setText(authenticate, state.preparing ? 'Installing…' : state.authenticating ? 'Waiting for browser authorization…' : ready ? (github.connected ? 'Reconnect GitHub' : 'Connect GitHub') : 'Install bundled Git')
    const statusSwitch = row.querySelector('[data-hd-git-status-switch]')
    const connected = github.connected === true
    if (statusSwitch) {
      const connectionLabel = connected ? 'GitHub connected' : 'GitHub not connected'
      statusSwitch.setAttribute('aria-checked', String(connected))
      statusSwitch.setAttribute('aria-label', connectionLabel)
      statusSwitch.title = connectionLabel
    }
  }

  const mountGit = section => {
    if (!section || section.querySelector('#harness-desktop-git-row')) {
      paintGit()
      return
    }
    const row = document.createElement('div')
    row.id = 'harness-desktop-git-row'
    row.innerHTML = `
      <div class="hd-git-compact">
        <button class="hd-git-disclosure" type="button" aria-expanded="false" aria-controls="harness-desktop-git-details" aria-label="Show Git details" title="Show Git details" data-hd-git-toggle>
          <span class="hd-git-copy"><span class="hd-git-title">Git & repository connection</span><span class="hd-git-summary" data-hd-git-summary>Checking Git components…</span></span>
          <span class="hd-git-chevron" aria-hidden="true">⌄</span>
        </button>
        <span class="hd-git-switch" role="switch" aria-checked="false" aria-readonly="true" aria-label="GitHub not connected" title="GitHub not connected" data-hd-git-status-switch></span>
      </div>
      <div id="harness-desktop-git-details" class="hd-git-details" data-hd-git-details hidden>
        <div class="hd-git-lines">
          <div class="hd-git-line"><span>Git</span><strong data-hd-git-version>Checking…</strong></div>
          <div class="hd-git-line"><span>HTTPS credentials</span><strong data-hd-gcm-status>Checking…</strong></div>
          <div class="hd-git-line"><span>GitHub / CNB SSH</span><strong data-hd-ssh-status>Checking…</strong></div>
        </div>
        <div class="hd-git-note">For first-time GitHub authorization, GCM opens your default browser and completes sign-in through a short-lived local callback. Later sign-ins reuse Windows Credential Manager. GitHub and GCM handle the authorization page and credentials; Harness never reads or displays passwords, tokens, cookies, verification codes, or SSH private keys. CNB can use Windows ssh-agent.</div>
        <div class="hd-git-actions"><button type="button" data-hd-git-refresh>Refresh status</button><button type="button" data-hd-git-auth>Connect GitHub</button></div>
      </div>
    `
    row.querySelector('[data-hd-git-toggle]').addEventListener('click', event => {
      const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true'
      event.currentTarget.setAttribute('aria-expanded', String(expanded))
      event.currentTarget.setAttribute('aria-label', expanded ? 'Hide Git details' : 'Show Git details')
      event.currentTarget.title = expanded ? 'Hide Git details' : 'Show Git details'
      row.querySelector('[data-hd-git-details]').hidden = !expanded
    })
    row.querySelector('[data-hd-git-refresh]').addEventListener('click', () => request('refresh-git-runtime'))
    row.querySelector('[data-hd-git-auth]').addEventListener('click', () => {
      const state = window.__HARNESS_DESKTOP_GIT_STATE__ || {}
      request(state.preparation?.canPrepare ? 'prepare-git-runtime' : 'authenticate-github')
    })
    section.appendChild(row)
    paintGit()
  }

  const paintTerminal = () => {
    const state = window.__HARNESS_DESKTOP_TERMINAL_STATE__ || {}
    const row = document.querySelector('#harness-desktop-terminal-row')
    if (!row) return
    const preferences = state.preferences || {}
    const capabilities = state.capabilities || {}
    const shells = Array.isArray(capabilities.shells) ? capabilities.shells : []
    const select = row.querySelector('[data-hd-terminal-shell]')
    const signature = shells.map(shell => `${shell.id}:${shell.label}:${shell.available ? 1 : 0}`).join('|')
    if (select.dataset.signature !== signature) {
      select.dataset.signature = signature
      select.replaceChildren(...shells.map(shell => {
        const option = document.createElement('option')
        option.value = shell.id
        option.textContent = `${shell.label}${shell.available ? '' : ' (unavailable)'}`
        option.disabled = !shell.available
        return option
      }))
    }
    const selectedId = preferences.shellId || capabilities.defaultShellId || shells.find(shell => shell.available)?.id || ''
    if (select.value !== selectedId) select.value = selectedId
    select.disabled = capabilities.pty !== true || !shells.some(shell => shell.available)
    const status = capabilities.pty !== true
      ? 'Integrated terminal is unavailable. Restart Harness Desktop and try again.'
      : 'Choose the shell to open in the integrated terminal.'
    setText(row.querySelector('[data-hd-terminal-status]'), status)
  }

  const mountTerminal = section => {
    if (!section || section.querySelector('#harness-desktop-terminal-row')) {
      paintTerminal()
      return
    }
    const row = document.createElement('div')
    row.id = 'harness-desktop-terminal-row'
    row.innerHTML = `
      <div class="hd-terminal-copy">
        <div class="hd-terminal-title">Integrated terminal shell</div>
        <div class="hd-terminal-status" data-hd-terminal-status>Checking local shells…</div>
      </div>
      <select data-hd-terminal-shell aria-label="Integrated terminal shell" disabled></select>
    `
    row.querySelector('[data-hd-terminal-shell]').addEventListener('change', event => {
      event.currentTarget.disabled = true
      request('terminal-shell', { shellId: event.currentTarget.value })
    })
    section.appendChild(row)
    paintTerminal()
  }

  const paintMobile = () => {
    const state = window.__HARNESS_DESKTOP_MOBILE_SYNC_STATE__ || {}
    const entry = document.querySelector('#harness-desktop-mobile-sync-entry')
    if (!entry) return
    const enabled = Boolean(state.enabled && state.running)
    const devices = Array.isArray(state.devices) ? state.devices.length : 0
    const remote = state.remote || {}
    const controlDevices = Array.isArray(state.control?.devices) ? state.control.devices : []
    const controlReady = controlDevices.filter(device => device.ready).length
    const connected = enabled && (devices > 0 || remote.status === 'connected')
    const detail = !enabled
      ? devices > 0 ? `${devices} device(s) paired; mobile sync is disabled` : 'Mobile sync is disabled'
      : connected
        ? `${devices || 1} device(s) connected${controlReady ? ` · ${controlReady} control-ready` : ''}`
        : 'Waiting for phone connection'
    entry.dataset.state = connected ? 'connected' : enabled ? 'waiting' : 'off'
    entry.setAttribute('aria-label', `Mobile and remote sync, ${detail}`)
    setText(document.querySelector('#harness-desktop-mobile-sync-tooltip [data-hd-mobile-entry-status]'), detail)
  }

  const findSettingsTrigger = () => {
    const semantic = document.querySelector('[data-slot="settings.trigger"] button, button[data-slot="settings.trigger"], [data-slot="sidebar.settings"] button, button[data-slot="sidebar.settings"]')
    if (semantic) return semantic
    const slot = document.querySelector('[data-slot="settings.trigger"], [data-slot="sidebar.settings"]')
    const slottedButton = slot?.matches?.('button') ? slot : slot?.querySelector?.('button') || slot?.closest?.('button')
    if (slottedButton) return slottedButton
    if (typeof document.querySelectorAll !== 'function') return null
    return [...document.querySelectorAll('button')].find(button => {
      const label = [button.getAttribute?.('aria-label'), button.getAttribute?.('title'), button.textContent].filter(Boolean).join(' ').trim()
      return /^(?:Settings)$/i.test(label)
    }) || null
  }

  const mobileEntryCompactForWidth = (width, settingsLabelVisible = false) => !settingsLabelVisible && Number.isFinite(width) && width > 0 && width <= 72
  const mobileEntryPortalPlacement = (hostRect, triggerRect, viewportWidth, settingsLabelVisible = false) => {
    const gap = 8
    const hostWidth = Number(hostRect?.width) || 0
    const compact = mobileEntryCompactForWidth(hostWidth, settingsLabelVisible)
    const size = compact ? 36 : 112
    const controlHeight = compact ? 36 : 42
    const safeViewportWidth = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : Number(hostRect?.right) || size + gap
    const preferredLeft = compact
      ? (Number(hostRect?.left) || 0) + Math.max(0, (hostWidth - size) / 2)
      : (Number(hostRect?.right) || size) - size
    const left = Math.max(gap, Math.min(safeViewportWidth - size - gap, Math.round(preferredLeft)))
    const triggerTop = Number(triggerRect?.top) || 0
    const triggerHeight = Number(triggerRect?.height) || controlHeight
    const top = compact
      ? Math.max(gap, Math.round(triggerTop - controlHeight - gap))
      : Math.max(gap, Math.round(triggerTop + (triggerHeight - controlHeight) / 2))
    return { compact, left, top, size }
  }
  let mobileEntryLayoutWidth = 0
  let mobileEntryLayoutHost = null
  let mobileEntryLayoutTrigger = null
  let mobileEntryResizeObserver = null
  const syncMobileEntryLayout = (host = mobileEntryLayoutHost, settingsTrigger = mobileEntryLayoutTrigger, observedWidth) => {
    const entry = document.querySelector('#harness-desktop-mobile-sync-entry')
    if (!entry || !host || !settingsTrigger || typeof host.getBoundingClientRect !== 'function' || typeof settingsTrigger.getBoundingClientRect !== 'function') return
    const hostRect = host.getBoundingClientRect()
    const triggerRect = settingsTrigger.getBoundingClientRect()
    const width = Number.isFinite(observedWidth) ? observedWidth : hostRect.width
    mobileEntryLayoutWidth = width
    if (width <= 0 || triggerRect.width <= 0 || triggerRect.height <= 0) {
      delete settingsTrigger.dataset.hdMobileEntryAnchor
      entry.hidden = true
      return
    }
    const placement = mobileEntryPortalPlacement({ left: hostRect.left, right: hostRect.right, width }, triggerRect, window.innerWidth, Boolean(settingsTrigger.textContent?.trim()))
    settingsTrigger.dataset.hdMobileEntryAnchor = placement.compact ? 'compact' : 'expanded'
    entry.dataset.hdMobileCompact = String(placement.compact)
    entry.style.left = `${placement.left}px`
    entry.style.top = `${placement.top}px`
    entry.hidden = false
  }
  const watchMobileEntryLayout = (host, settingsTrigger) => {
    if (mobileEntryLayoutHost === host && mobileEntryLayoutTrigger === settingsTrigger) {
      syncMobileEntryLayout(host, settingsTrigger)
      return
    }
    mobileEntryResizeObserver?.disconnect()
    if (mobileEntryLayoutTrigger?.dataset) delete mobileEntryLayoutTrigger.dataset.hdMobileEntryAnchor
    mobileEntryLayoutHost = host
    mobileEntryLayoutTrigger = settingsTrigger
    mobileEntryLayoutWidth = 0
    mobileEntryResizeObserver = typeof ResizeObserver === 'function'
      ? new ResizeObserver(entries => {
          if (mobileEntryLayoutHost !== host || mobileEntryLayoutTrigger !== settingsTrigger) return
          const hostEntry = entries.find(entry => entry.target === host)
          syncMobileEntryLayout(host, settingsTrigger, hostEntry?.contentRect?.width ?? mobileEntryLayoutWidth)
        })
      : null
    mobileEntryResizeObserver?.observe(host)
    mobileEntryResizeObserver?.observe(settingsTrigger)
    syncMobileEntryLayout(host, settingsTrigger)
  }
  window.addEventListener('resize', () => syncMobileEntryLayout())
  document.addEventListener('scroll', () => syncMobileEntryLayout(), true)
  const activateMobileEntry = (event, open = request) => {
    event?.preventDefault?.()
    event?.stopImmediatePropagation?.()
    event?.stopPropagation?.()
    const tooltip = document.querySelector('#harness-desktop-mobile-sync-tooltip')
    if (tooltip) tooltip.hidden = true
    open('open-mobile-sync')
  }

  const mountMobileEntry = () => {
    document.querySelector('#harness-desktop-mobile-sync-row')?.remove()
    if (typeof document.body?.append !== 'function') return
    let entry = document.querySelector('#harness-desktop-mobile-sync-entry')
    if (!entry) {
      entry = document.createElement('button')
      entry.id = 'harness-desktop-mobile-sync-entry'
      entry.type = 'button'
      entry.setAttribute('aria-haspopup', 'dialog')
      entry.setAttribute('aria-controls', 'mobileSyncOverlay')
      entry.setAttribute('aria-describedby', 'harness-desktop-mobile-sync-tooltip')
      entry.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="5" y="2.5" width="10" height="15" rx="2.2" stroke="currentColor" stroke-width="1.45"/><path d="M8.2 5.1h3.6M9.2 14.9h1.6" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg><span class="hd-mobile-entry-label">Mobile sync</span><span class="hd-mobile-entry-dot" aria-hidden="true"></span>'
      entry.addEventListener('click', activateMobileEntry, true)
      const showTooltip = () => {
        const tooltip = document.querySelector('#harness-desktop-mobile-sync-tooltip')
        if (!tooltip || typeof entry.getBoundingClientRect !== 'function') return
        tooltip.hidden = false
        const entryRect = entry.getBoundingClientRect()
        const tooltipRect = tooltip.getBoundingClientRect()
        const left = Math.max(10, Math.min(window.innerWidth - tooltipRect.width - 10, entryRect.left + entryRect.width / 2 - tooltipRect.width / 2))
        tooltip.style.left = `${Math.round(left)}px`
        tooltip.style.bottom = `${Math.max(10, Math.round(window.innerHeight - entryRect.top + 8))}px`
      }
      const hideTooltip = () => {
        const tooltip = document.querySelector('#harness-desktop-mobile-sync-tooltip')
        if (tooltip) tooltip.hidden = true
      }
      entry.addEventListener('pointerenter', showTooltip)
      entry.addEventListener('pointerleave', hideTooltip)
      entry.addEventListener('focus', showTooltip)
      entry.addEventListener('blur', hideTooltip)
    }
    if (entry.parentElement !== document.body) document.body.append(entry)
    let tooltip = document.querySelector('#harness-desktop-mobile-sync-tooltip')
    if (!tooltip) {
      tooltip = document.createElement('div')
      tooltip.id = 'harness-desktop-mobile-sync-tooltip'
      tooltip.setAttribute('role', 'tooltip')
      tooltip.hidden = true
      tooltip.innerHTML = '<strong>Mobile & remote sync</strong><span data-hd-mobile-entry-status>Checking connection status…</span>'
      document.body.append(tooltip)
    }
    const settingsTrigger = findSettingsTrigger()
    const host = settingsTrigger?.parentElement
    if (!settingsTrigger || !host) {
      mobileEntryResizeObserver?.disconnect()
      if (mobileEntryLayoutTrigger?.dataset) delete mobileEntryLayoutTrigger.dataset.hdMobileEntryAnchor
      mobileEntryLayoutHost = null
      mobileEntryLayoutTrigger = null
      entry.dataset.hdMobileCompact = 'false'
      entry.style.left = '104px'
      entry.style.top = 'auto'
      entry.style.bottom = '10px'
      entry.hidden = false
      paintMobile()
      return
    }
    entry.style.bottom = ''
    watchMobileEntryLayout(host, settingsTrigger)
    paintMobile()
  }

  const mount = () => {
    mountUpdateCenter()
    mountMobileEntry()
    const dialogs = typeof document.querySelectorAll === 'function'
      ? [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
      : [document.querySelector('[role="dialog"][aria-modal="true"]')]
    const dialog = dialogs.find(candidate => candidate && candidate.id !== 'harness-desktop-update-center' && (typeof candidate.closest !== 'function' || !candidate.closest('#harness-desktop-update-center')))
    if (!dialog) return
    const settingsNav = dialog.querySelector(':scope > nav')
    const general = settingsNav
      ? [...settingsNav.querySelectorAll('button')].find(button => /General/i.test(button.textContent || ''))
      : null
    if (!settingsNav || !general) return
    const content = dialog.querySelector(':scope > nav + div')
    if (!content) return
    const options = content?.lastElementChild
    dialog.dataset.hdSettingsLayout = 'true'
    settingsNav.dataset.hdSettingsNav = 'true'
    content.dataset.hdSettingsContent = 'true'
    if (options) options.dataset.hdSettingsOptions = 'true'
    const configButton = [...dialog.querySelectorAll('button')].find(button => /Open configuration file/i.test(button.textContent || ''))
    if (configButton && !configButton.dataset.hdDesktopOpen) {
      configButton.dataset.hdDesktopOpen = 'true'
      configButton.addEventListener('click', event => {
        event.preventDefault()
        event.stopImmediatePropagation()
        request('open-config-file')
      }, true)
    }
    if (general.getAttribute('aria-current') !== 'true') return
    const slot = dialog.querySelector('[data-slot="settings.general.item"]')
    const section = slot?.parentElement || options?.firstElementChild || options
    mountTerminal(section)
    mountGit(section)
    paint()
  }

  window.__HARNESS_DESKTOP_RENDER_UPDATES__ = () => {
    mount()
    paint()
    paintTerminal()
    paintGit()
    paintMobile()
  }
  window.__HARNESS_DESKTOP_RENDER_TERMINAL__ = () => {
    mount()
    paintTerminal()
  }
  window.__HARNESS_DESKTOP_RENDER_GIT__ = () => {
    mount()
    paintGit()
  }
  window.__HARNESS_DESKTOP_RENDER_MOBILE_SYNC__ = () => {
    mount()
    paintMobile()
  }
  const officialSettingsMutationTouchesUi = records => {
    const settingsContextSelector = '[role="dialog"][aria-modal="true"],[data-slot="settings.trigger"],[data-slot="sidebar.settings"]'
    const mountedRootSelector = `${settingsContextSelector},#harness-desktop-mobile-sync-entry,#harness-desktop-mobile-sync-tooltip,#harness-desktop-update-center,#harness-desktop-version-button`
    const settingsLabel = value => /^(?:Settings)$/i.test(String(value || '').trim())
    const containsNamedSettingsButton = element => {
      if (!element) return false
      const buttons = element.matches?.('button') ? [element] : []
      if (typeof element.querySelectorAll === 'function') buttons.push(...element.querySelectorAll('button'))
      return buttons.some(button => settingsLabel([button.getAttribute?.('aria-label'), button.getAttribute?.('title'), button.textContent].filter(Boolean).join(' ')))
    }
    for (const record of records) {
      const target = record.target?.nodeType === 1 ? record.target : record.target?.parentElement
      if (target?.closest?.(settingsContextSelector) || containsNamedSettingsButton(target)) return true
      for (const node of [...record.addedNodes, ...record.removedNodes]) {
        if (node.nodeType !== 1) {
          if (target?.matches?.('button') && settingsLabel(node.textContent)) return true
          continue
        }
        if (node.matches?.(mountedRootSelector) || node.querySelector?.(mountedRootSelector) || containsNamedSettingsButton(node)) return true
      }
    }
    return false
  }
  let mountScheduled = false
  const scheduleMount = () => {
    if (mountScheduled) return
    mountScheduled = true
    setTimeout(() => {
      mountScheduled = false
      mount()
    }, 80)
  }
  new MutationObserver(records => {
    if (officialSettingsMutationTouchesUi(records)) scheduleMount()
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current'] })
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeUpdateCenter()
    })
  }
  mount()
}

function officialSubagentEnhancementsBootstrap() {
  if (window.__HARNESS_DESKTOP_SUBAGENT_ENHANCEMENTS__) return
  window.__HARNESS_DESKTOP_SUBAGENT_ENHANCEMENTS__ = true

  const style = document.createElement('style')
  style.dataset.harnessDesktop = 'subagent-enhancements'
  style.textContent = `
    .hd-subagent-panel { box-sizing:border-box!important; width:min(680px,calc(100vw - 32px))!important; min-width:min(680px,calc(100vw - 32px))!important; max-width:calc(100vw - 32px)!important; max-height:min(78vh,820px)!important; overflow:auto!important; }
    [data-hd-subagent-trigger] { position:relative!important; z-index:1!important; min-height:34px!important; cursor:pointer!important; pointer-events:auto!important; }
    .hd-subagent-panel [data-hd-subagent-row] { position:relative!important; box-sizing:border-box!important; min-height:58px!important; padding:8px 128px 8px 38px!important; cursor:pointer!important; pointer-events:auto!important; }
    .hd-subagent-panel [data-hd-subagent-row]:hover { background:color-mix(in srgb,var(--dsw-alias-brand-primary,#6f8cff) 10%,transparent)!important; }
    .hd-subagent-open-detail { position:absolute; right:12px; top:50%; max-width:108px; overflow:hidden; color:var(--dsw-alias-brand-primary,#5877ef); font-size:12px; font-weight:600; white-space:nowrap; text-overflow:ellipsis; transform:translateY(-50%); pointer-events:none; }
    .hd-subagent-running-indicator { position:absolute; left:12px; top:50%; display:flex; align-items:center; gap:2px; width:16px; height:18px; transform:translateY(-50%); pointer-events:none; }
    .hd-subagent-running-indicator i { display:block; width:3px; height:9px; border-radius:2px; background:var(--dsw-alias-brand-primary,#6f8cff); animation:hd-subagent-running 1s ease-in-out infinite; }
    .hd-subagent-running-indicator i:nth-child(2) { animation-delay:.14s; }
    .hd-subagent-running-indicator i:nth-child(3) { animation-delay:.28s; }
    .hd-subagent-detail-label { display:inline-flex; align-items:center; gap:6px; min-height:24px; margin-left:10px; padding:0 9px; border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary,#6f8cff) 28%,transparent); border-radius:999px; background:color-mix(in srgb,var(--dsw-alias-brand-primary,#6f8cff) 8%,transparent); color:var(--dsw-alias-brand-primary,#5877ef); font-size:12px; font-weight:600; white-space:nowrap; }
    .hd-subagent-detail-label::before { width:7px; height:7px; border-radius:50%; background:#22b573; box-shadow:0 0 0 3px color-mix(in srgb,#22b573 16%,transparent); content:''; }
    .hd-subagent-detail-label.hd-subagent-detail-history { border-color:var(--dsw-alias-border-l2,#ccd2d9); background:var(--dsw-alias-bg-layer-2,#f4f6f8); color:var(--dsw-alias-label-secondary,#5f6b76); }
    .hd-subagent-detail-label.hd-subagent-detail-history::before { background:#89939e; box-shadow:none; }
    @keyframes hd-subagent-running { 0%,100%{height:5px;opacity:.42} 50%{height:15px;opacity:1} }
    @media (prefers-reduced-motion:reduce) { .hd-subagent-running-indicator i { animation:none; height:9px; opacity:.85; } }
  `
  document.head.appendChild(style)

  const visible = element => {
    if (!(element instanceof HTMLElement)) return false
    const rect = element.getBoundingClientRect()
    const computed = getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && computed.display !== 'none' && computed.visibility !== 'hidden'
  }

  const isGreen = value => {
    const match = String(value || '').match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i)
    if (!match) return false
    const [, red, green, blue] = match.map(Number)
    return green >= 100 && green > red * 1.25 && green > blue * 1.08
  }

  const hasRunningSignal = row => {
    if (/working|running|executing/i.test(row.textContent || '')) return true
    return [...row.querySelectorAll('*')].some(element => {
      const rect = element.getBoundingClientRect()
      if (rect.width < 2 || rect.width > 18 || rect.height < 2 || rect.height > 18) return false
      const computed = getComputedStyle(element)
      return isGreen(computed.backgroundColor) || isGreen(computed.color) || isGreen(computed.fill)
    })
  }

  const rowForToken = (node, panel) => {
    let row = node.closest('button,[role="treeitem"],[role="menuitem"],[role="option"],li')
    if (row && panel.contains(row)) return row
    row = node.parentElement
    while (row && row !== panel) {
      const rect = row.getBoundingClientRect()
      if (rect.width >= 220 && rect.height >= 34 && rect.height <= 110) return row
      row = row.parentElement
    }
    return null
  }

  const markPanel = panel => {
    if (!visible(panel)) return
    const tokenNodes = [...panel.querySelectorAll('*')].filter(element => {
      if (element.children.length) return false
      return /\b\d+(?:\.\d+)?\s*[KMG]?\s*tok\b/i.test(element.textContent || '')
    })
    if (!tokenNodes.length) return
    panel.classList.add('hd-subagent-panel')
    if (panel.parentElement?.matches('[data-radix-popper-content-wrapper]')) {
      panel.parentElement.style.setProperty('max-width', 'calc(100vw - 16px)')
    }
    const rows = new Set(tokenNodes.map(node => rowForToken(node, panel)).filter(Boolean))
    rows.forEach(row => {
      row.dataset.hdSubagentRow = 'true'
      if (!row.querySelector(':scope > .hd-subagent-open-detail')) {
        const affordance = document.createElement('span')
        affordance.className = 'hd-subagent-open-detail'
        affordance.textContent = 'Open run details →'
        row.append(affordance)
      }
      const marker = row.querySelector(':scope > .hd-subagent-running-indicator')
      if (!hasRunningSignal(row)) {
        marker?.remove()
        return
      }
      if (marker) return
      const indicator = document.createElement('span')
      indicator.className = 'hd-subagent-running-indicator'
      indicator.setAttribute('aria-label', 'Running')
      indicator.innerHTML = '<i></i><i></i><i></i>'
      row.prepend(indicator)
    })
  }

  const markDetailPage = () => {
    const hierarchy = document.querySelector('nav[aria-label="Session hierarchy"]')
    if (!hierarchy) return
    const buttons = hierarchy.querySelectorAll('button')
    const existing = hierarchy.parentElement?.querySelector(':scope > .hd-subagent-detail-label')
    if (buttons.length < 2) {
      existing?.remove()
      return
    }
    const historyRecord = [...document.querySelectorAll('strong')].some(element => /One-shot subagent record|One-shot subagent record/i.test(element.textContent || ''))
    const label = existing || document.createElement('span')
    label.className = `hd-subagent-detail-label${historyRecord ? ' hd-subagent-detail-history' : ''}`
    label.textContent = historyRecord ? 'Subagent history · full record' : 'Subagent session · resumable'
    label.title = historyRecord
      ? 'This view keeps the complete execution record for a one-shot subagent. Click the parent session on the left to return.'
      : 'This view shows resumable subagent sessions. Click the parent session on the left to return.'
    if (!existing) hierarchy.insertAdjacentElement('afterend', label)
  }

  const scan = () => {
    document.querySelectorAll('button').forEach(button => {
      if (!/\d+\s*subagents?/i.test(button.textContent || '')) return
      button.dataset.hdSubagentTrigger = 'true'
      button.title = 'View subagent run details'
      if (button.dataset.hdSubagentBound) return
      button.dataset.hdSubagentBound = 'true'
      button.addEventListener('click', () => [0, 60, 180].forEach(delay => setTimeout(scan, delay)))
    })

    const candidates = [...document.querySelectorAll('[role="menu"],[role="listbox"],[role="dialog"],[data-radix-popper-content-wrapper] > *,body > div')]
      .filter(visible)
      .filter(element => {
        const rect = element.getBoundingClientRect()
        if (rect.width > innerWidth * .94 && rect.height > innerHeight * .9) return false
        const text = element.textContent || ''
        return (text.match(/\btok\b/gi) || []).length >= 1
      })
      .sort((left, right) => {
        const a = left.getBoundingClientRect()
        const b = right.getBoundingClientRect()
        return a.width * a.height - b.width * b.height
      })
    if (candidates[0]) markPanel(candidates[0])
    markDetailPage()
  }

  let timer = null
  let scanDeadline = 0
  const flushScan = () => {
    const remaining = scanDeadline - performance.now()
    if (remaining > 0) {
      timer = setTimeout(flushScan, remaining)
      return
    }
    timer = null
    scan()
  }
  const schedule = () => {
    scanDeadline = performance.now() + 70
    timer ??= setTimeout(flushScan, 70)
  }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true })
  addEventListener('resize', schedule)
  scan()
}

function showPrPreviewNotice(candidate) {
  if (!candidate) return false
  pendingUpdateKind = 'preview'
  pendingComponentUpdate = null
  prPreviewState = { ...prPreviewState, available: true, candidate }
  return true
}

async function refreshPrPreviewState({ discover = false } = {}) {
  try {
    const base = await api.getPrPreviewUpdateState()
    prPreviewState = { ...prPreviewState, ...base, checking: false, changing: false, error: '' }
    updateState = {
      ...updateState,
      preferences: { ...(updateState.preferences || {}), previewEnabled: base.enabled === true }
    }
    if (!base.enabled || (!base.configured && !base.ready)) {
      await publishUpdateState()
      return prPreviewState
    }
    if (!discover) {
      if (base.candidate) showPrPreviewNotice(base.candidate)
      await publishUpdateState()
      return prPreviewState
    }
    prPreviewState = { ...prPreviewState, checking: true, available: false, candidate: null, progress: null }
    await publishUpdateState()
    const result = await api.checkPrPreviewUpdates()
    prPreviewState = { ...prPreviewState, ...result, checking: false, available: result.available === true, candidate: result.candidate || null, error: '' }
    if (result.available && result.candidate) showPrPreviewNotice(result.candidate)
    if (typeof api.getUnifiedUpdateState === 'function') {
      try {
        updateState = { ...updateState, ...(await api.getUnifiedUpdateState()) }
      } catch (error) {
        updateState = { ...updateState, installError: error.message || String(error) }
      }
    }
  } catch (error) {
    prPreviewState = { ...prPreviewState, checking: false, available: false, candidate: null, error: error.message }
  }
  await publishUpdateState()
  return prPreviewState
}

async function setPrPreviewChannelEnabled(enabled) {
  prPreviewState = { ...prPreviewState, changing: true, error: '' }
  await publishUpdateState()
  try {
    const result = await api.setPrPreviewUpdatesEnabled(enabled === true)
    prPreviewState = { ...prPreviewState, ...result, enabled: enabled === true, changing: false, available: false, candidate: null }
    updateState = {
      ...updateState,
      preferences: { ...(updateState.preferences || {}), previewEnabled: enabled === true }
    }
    if (enabled) {
      await refreshPrPreviewState({ discover: true })
    } else {
      if (pendingUpdateKind === 'preview') {
        closeUpdateNotice()
        pendingUpdateKind = 'installer'
      }
      if (typeof api.getUnifiedUpdateState === 'function') {
        updateState = { ...updateState, ...(await api.getUnifiedUpdateState()) }
      }
    }
  } catch (error) {
    prPreviewState = { ...prPreviewState, changing: false, error: error.message }
  }
  await publishUpdateState()
  return prPreviewState
}

async function publishUpdateState() {
  if (!runtimeView.getURL()) return
  const serialized = JSON.stringify({ ...updateState, preview: prPreviewState }).replaceAll('<', '\\u003c')
  await runtimeView.executeJavaScript(`window.__HARNESS_DESKTOP_UPDATE_STATE__ = ${serialized}; window.__HARNESS_DESKTOP_RENDER_UPDATES__?.();`, true).catch(() => {})
}

async function publishGitRuntimeState() {
  if (!runtimeView.getURL()) return
  const serialized = JSON.stringify(gitRuntimeState).replaceAll('<', '\\u003c')
  await runtimeView.executeJavaScript(`window.__HARNESS_DESKTOP_GIT_STATE__ = ${serialized}; window.__HARNESS_DESKTOP_RENDER_GIT__?.();`, true).catch(() => {})
}

async function publishTerminalSettingsState() {
  if (!runtimeView.getURL()) return
  const serialized = JSON.stringify({ preferences: terminalPreferences, capabilities: terminalCapabilities }).replaceAll('<', '\\u003c')
  await runtimeView.executeJavaScript(`window.__HARNESS_DESKTOP_TERMINAL_STATE__ = ${serialized}; window.__HARNESS_DESKTOP_RENDER_TERMINAL__?.();`, true).catch(() => {})
}

async function refreshGitRuntimeStatus() {
  gitRuntimeState = { ...gitRuntimeState, loading: true, message: '' }
  await publishGitRuntimeState()
  try {
    const status = await api.refreshGitRuntimeStatus()
    gitRuntimeState = { ...gitRuntimeState, ...status, loading: false, message: '' }
  } catch (error) {
    gitRuntimeState = { ...gitRuntimeState, loading: false, message: `Git status check failed: ${error.message}` }
  }
  await publishGitRuntimeState()
}

async function publishMobileSyncState() {
  if (!runtimeView.getURL()) return
  const serialized = JSON.stringify(mobileSyncState).replaceAll('<', '\\u003c')
  await runtimeView.executeJavaScript(`window.__HARNESS_DESKTOP_MOBILE_SYNC_STATE__ = ${serialized}; window.__HARNESS_DESKTOP_RENDER_MOBILE_SYNC__?.();`, true).catch(() => {})
}

async function publishComputerUsePluginState() {
  if (!runtimeView.getURL()) return
  const serialized = JSON.stringify(computerUsePluginState).replaceAll('<', '\\u003c')
  await runtimeView.executeJavaScript(`(() => { const snapshot = ${serialized}; window.__HARNESS_DESKTOP_COMPUTER_USE_STATE__ = snapshot; window.dispatchEvent(new CustomEvent('harness-desktop:computer-use-state', { detail: snapshot })); })();`, true).catch(() => {})
}

async function refreshComputerUsePluginState({ notice = '', loading = false } = {}) {
  if (computerUsePluginMutationPending) return computerUsePluginState
  if (loading) {
    computerUsePluginState = { ...computerUsePluginState, loading: true, notice: '', error: '' }
    await publishComputerUsePluginState()
  }
  try {
    const session = await api.getComputerUseState()
    if (computerUsePluginMutationPending) return computerUsePluginState
    computerUsePluginState = { loading: false, notice, error: '', session }
  } catch (error) {
    if (computerUsePluginMutationPending) return computerUsePluginState
    computerUsePluginState = { ...computerUsePluginState, loading: false, notice: '', error: error.message || String(error) }
  }
  await publishComputerUsePluginState()
  return computerUsePluginState
}

async function mutateComputerUsePluginState(operation, notice) {
  if (computerUsePluginMutationPending) return computerUsePluginState
  computerUsePluginMutationPending = true
  computerUsePluginState = { ...computerUsePluginState, loading: true, notice: '', error: '' }
  await publishComputerUsePluginState()
  try {
    const session = await operation()
    computerUsePluginState = { loading: false, notice: typeof notice === 'function' ? notice(session) : notice, error: '', session }
  } catch (error) {
    computerUsePluginState = { ...computerUsePluginState, loading: false, notice: '', error: error.message || String(error) }
  } finally {
    computerUsePluginMutationPending = false
  }
  await publishComputerUsePluginState()
  return computerUsePluginState
}

async function publishAppearanceState() {
  applyShellTheme()
  applyShellUiMode()
  await themeIntegration.publish(runtimeView, appearanceState, themeCatalog).catch(() => {})
}

async function publishModelRoutingState() {
  await modelRoutingIntegration.publish(runtimeView, modelRoutingState).catch(() => {})
}

async function checkUpdates() {
  const unifiedCheck = typeof api.checkUnifiedUpdates === 'function'
  const preservedProgress = updateState.installProgress?.phase === 'ready' ? updateState.installProgress : null
  updateState = { ...updateState, checking: true, checkError: '', installError: '', installProgress: preservedProgress }
  await publishUpdateState()
  try {
    const result = unifiedCheck ? await api.checkUnifiedUpdates() : await api.checkUpdates()
    updateState = { ...updateState, ...result, checking: false, checkError: '', installError: '' }
    pendingUpdateKind = 'installer'
    pendingComponentUpdate = null
  } catch (error) {
    const message = error?.message || String(error)
    updateState = { ...updateState, checking: false, checkError: message, app: { error: message }, harness: updateState.harness }
  }
  await publishUpdateState()
  if (prPreviewState.enabled && (prPreviewState.configured || prPreviewState.ready)) await refreshPrPreviewState({ discover: !unifiedCheck })
}

async function runUnifiedUpdateAction(id, action) {
  const allowedActions = new Set(['check', 'install', 'apply', 'exit', 'settings'])
  const safeId = String(id || '').trim()
  if (!safeId || !allowedActions.has(action) || typeof api.runUnifiedUpdateAction !== 'function') return
  const busy = ['install', 'apply'].includes(action)
  const previewAction = /^(?:pr-[a-f0-9]{64}|active-pr-[1-9]\d*-[a-f0-9]{40})$/.test(safeId)
  const selected = updateState.items?.find(item => item?.id === safeId) || null
  const selectedKind = safeId === 'desktop'
    ? 'desktop'
    : safeId === 'component'
      ? 'component'
      : String(selected?.kind || '')
  if (busy) {
    updateState = {
      ...updateState,
      installing: true,
      installError: '',
      installProgress: previewAction
        ? updateState.installProgress
        : {
            kind: selectedKind,
            id: safeId,
            version: String(selected?.version || ''),
            phase: action === 'apply' ? 'apply' : 'prepare'
          }
    }
    if (previewAction) {
      prPreviewState = {
        ...prPreviewState,
        checking: true,
        progress: {
          kind: 'pr-preview',
          candidateId: safeId,
          releaseVersion: String(selected?.version || ''),
          phase: action === 'apply' ? 'apply' : 'prepare'
        },
        error: ''
      }
    }
  }
  await publishUpdateState()
  try {
    const result = await api.runUnifiedUpdateAction(safeId, action)
    if (result && typeof result === 'object') updateState = { ...updateState, ...result }
    if (!previewAction && result?.upToDate) {
      updateState = { ...updateState, installProgress: { kind: selectedKind, id: safeId, version: result.version || selected?.version || '', phase: 'current' } }
    } else if (!previewAction && result?.ready) {
      updateState = { ...updateState, installProgress: { kind: selectedKind, id: safeId, version: result.version || selected?.version || '', phase: 'ready' } }
    }
    if (typeof api.getUnifiedUpdateState === 'function') updateState = { ...updateState, ...(await api.getUnifiedUpdateState()) }
    updateState = { ...updateState, installing: false, installError: '' }
    if (previewAction) prPreviewState = { ...prPreviewState, checking: false }
  } catch (error) {
    const message = error?.message || String(error)
    const previousInstall = updateState.installProgress && typeof updateState.installProgress === 'object'
      ? updateState.installProgress
      : { kind: selectedKind, id: safeId, version: String(selected?.version || ''), phase: 'prepare' }
    updateState = {
      ...updateState,
      installing: false,
      installError: message,
      installProgress: previewAction
        ? updateState.installProgress
        : { ...previousInstall, failedPhase: String(previousInstall.phase || 'prepare'), phase: 'error', message }
    }
    if (previewAction) {
      const previous = prPreviewState.progress && typeof prPreviewState.progress === 'object'
        ? prPreviewState.progress
        : { candidateId: safeId, phase: 'prepare' }
      prPreviewState = {
        ...prPreviewState,
        checking: false,
        progress: { ...previous, failedPhase: String(previous.phase || 'prepare'), phase: 'error', message },
        error: message
      }
    }
  }
  await publishUpdateState()
}

async function installUpdate({ kind = '', id = '' } = {}) {
  const normalizedKind = String(kind || '').toLowerCase()
  if (['pr', 'preview'].includes(normalizedKind)) pendingUpdateKind = 'preview'
  else if (['component', 'components', 'harness'].includes(normalizedKind)) pendingUpdateKind = 'components'
  else if (normalizedKind) pendingUpdateKind = 'installer'
  updateState = { ...updateState, installing: true, installError: '', installProgress: { phase: 'checksum', kind: normalizedKind, id } }
  await publishUpdateState()
  try {
    const preview = pendingUpdateKind === 'preview'
    const component = pendingUpdateKind === 'components'
    if (preview) {
      await api.applyPrPreviewUpdate({ id })
      updateState = { ...updateState, installing: false, installError: '', installProgress: null }
      await refreshPrPreviewState()
      await publishUpdateState()
      return
    }
    const result = component ? await api.stageComponentUpdates() : await api.installUpdate()
    const ready = component ? result?.state?.phase === 'ready' : result?.ready
    const version = component ? result?.state?.pending?.releaseVersion || pendingComponentUpdate?.lastCheck?.releaseVersion : result?.version
    if (!component && result?.upToDate) {
      updateState = { ...updateState, installing: false, installError: '', installProgress: { phase: 'current', version } }
      await publishUpdateState()
      return
    }
    if (ready) {
      updateState = { ...updateState, installing: false, installError: '', installProgress: { phase: 'ready', version } }
      await publishUpdateState()
      showUpdateReady(version, component ? 'components' : 'installer')
      return
    }
    updateState = { ...updateState, installing: false, installError: '', installProgress: null }
    await publishUpdateState()
  } catch (error) {
    updateState = { ...updateState, installing: false, installError: error.message, installProgress: null }
    await publishUpdateState()
  }
}

runtimeView.addEventListener('dom-ready', async () => {
  await runtimeView.executeJavaScript(`(${officialSettingsBootstrap.toString()})()`, true).catch(error => console.error('Unable to inject official settings enhancements:', error))
  await runtimeView.executeJavaScript(`(${officialSubagentEnhancementsBootstrap.toString()})()`, true).catch(() => {})
  await themeIntegration.install(runtimeView).catch(() => {})
  await modelRoutingIntegration.install(runtimeView).catch(() => {})
  await workspaceLinksIntegration.install(runtimeView).catch(() => {})
  await publishUpdateState()
  await publishTerminalSettingsState()
  await publishGitRuntimeState()
  await publishMobileSyncState()
  await publishComputerUsePluginState()
  await publishAppearanceState()
  await publishModelRoutingState()
  startupWebviewReady = true
})

runtimeView.addEventListener('will-navigate', event => {
  if (event.isMainFrame === false) return
  let target
  try { target = new URL(event.url) } catch { return }
  if (target.protocol !== 'harness-desktop:') return
  event.preventDefault()
  if (target.hostname === 'check-updates') {
    checkUpdates()
  } else if (target.hostname === 'update-action') {
    const id = target.searchParams.get('id') || ''
    const action = target.searchParams.get('action') || ''
    runUnifiedUpdateAction(id, action)
  } else if (target.hostname === 'install-update') {
    installUpdate({ kind: target.searchParams.get('kind') || '', id: target.searchParams.get('id') || '' })
  } else if (target.hostname === 'auto-check') {
    const enabled = target.searchParams.get('enabled') !== '0'
    api.setUpdatePreferences({ checkOnStartup: enabled }).then(preferences => {
      updateState = { ...updateState, preferences }
      publishUpdateState()
    })
  } else if (target.hostname === 'terminal-shell') {
    const shellId = target.searchParams.get('shellId') || ''
    api.setTerminalPreferences({ shellId }).then(preferences => {
      terminalPreferences = { ...terminalPreferences, ...preferences }
      updateTerminalControls()
      publishTerminalSettingsState()
    }).catch(error => {
      showTerminalStatus(`Shell configuration failed: ${error.message}`, true)
      publishTerminalSettingsState()
    })
  } else if (target.hostname === 'preview-updates-toggle') {
    const enabled = target.searchParams.get('enabled') !== '0'
    setPrPreviewChannelEnabled(enabled)
  } else if (target.hostname === 'open-release') {
    const url = target.searchParams.get('url')
    if (url) api.openLink(url).catch(() => {})
  } else if (target.hostname === 'open-external') {
    const url = target.searchParams.get('url')
    // A plain left click in chat is an explicit user request to leave Harness.
    // Keep validation in the main-process router, but select the system browser
    // rather than silently replacing the right-side embedded workspace.
    if (url) api.openLink(url, { userChoice: 'system' }).catch(() => {})
  } else if (target.hostname === 'copy-session-id') {
    const value = target.searchParams.get('value')
    if (value) api.copyText(value).catch(() => {})
  } else if (target.hostname === 'open-session-window') {
    const sessionId = target.searchParams.get('sessionId')
    if (sessionId) api.openSessionWindow(sessionId).catch(() => {})
  } else if (target.hostname === 'preview-local') {
    const localPath = target.searchParams.get('path')
    if (localPath && window.harnessDesktopRightWorkspace?.openLocalDocument) window.harnessDesktopRightWorkspace.openLocalDocument(localPath)
    else if (localPath) api.openLocal(localPath).catch(() => {})
  } else if (target.hostname === 'open-local') {
    const localPath = target.searchParams.get('path')
    const reveal = target.searchParams.get('reveal') === '1'
    if (localPath) api.openLocal(localPath, { reveal }).catch(() => {})
  } else if (target.hostname === 'open-config-file') {
    api.openHarnessSettings().catch(() => {})
  } else if (target.hostname === 'refresh-git-runtime') {
    refreshGitRuntimeStatus()
  } else if (target.hostname === 'prepare-git-runtime') {
    gitRuntimeState = { ...gitRuntimeState, preparing: true, message: 'Downloading and verifying official MinGit and Git Credential Manager…' }
    publishGitRuntimeState()
    api.prepareGitRuntime().then(status => {
      gitRuntimeState = { ...gitRuntimeState, ...status, preparing: false, loading: false, message: 'Bundled Git is ready. Restart Harness Desktop so task processes can use it.' }
      publishGitRuntimeState()
    }).catch(error => {
      gitRuntimeState = { ...gitRuntimeState, preparing: false, message: `Bundled Git installation failed: ${error.message}` }
      publishGitRuntimeState()
    })
  } else if (target.hostname === 'authenticate-github') {
    if (gitRuntimeState.authenticating) return
    gitRuntimeState = { ...gitRuntimeState, authenticating: true, message: 'Opening the GitHub sign-in page for you to complete…' }
    publishGitRuntimeState()
    api.openGitAuthentication('github').then(async result => {
      if (result?.connected) {
        const status = await api.refreshGitRuntimeStatus()
        gitRuntimeState = { ...gitRuntimeState, ...status, authenticating: false, loading: false, message: 'GitHub authorization completed. Connection status refreshed automatically.' }
      } else {
        gitRuntimeState = {
          ...gitRuntimeState,
          authenticating: false,
          message: result?.started ? 'GitHub authorization was not completed or credentials were not saved to Windows Credential Manager. Please retry.' : 'Unable to start GitHub sign-in. Refresh the status and try again.'
        }
      }
      await publishGitRuntimeState()
    }).catch(error => {
      gitRuntimeState = { ...gitRuntimeState, authenticating: false, message: `Failed to start GitHub sign-in: ${error.message}` }
      publishGitRuntimeState()
    })
  } else if (target.hostname === 'computer-use-refresh') {
    refreshComputerUsePluginState({ notice: 'refreshed', loading: true })
  } else if (target.hostname === 'computer-use-status') {
    refreshComputerUsePluginState()
  } else if (target.hostname === 'computer-use-toggle') {
    const enabled = target.searchParams.get('enabled') !== '0'
    mutateComputerUsePluginState(
      () => api.setComputerUseEnabled(enabled),
      session => enabled ? (session?.authorization?.scope === 'none' ? 'requested' : 'resumed') : 'stopped'
    )
  } else if (target.hostname === 'computer-use-revoke-permanent') {
    mutateComputerUsePluginState(() => api.revokeComputerUsePermanentGrant(), 'revoked')
  } else if (target.hostname === 'open-mobile-sync') {
    openMobileSync()
  } else if (target.hostname === 'open-appearance') {
    openSkinPicker({ fromSettings: target.searchParams.get('source') === 'settings' })
  } else if (target.hostname === 'open-model-routing') {
    openModelRouting()
  } else if (target.hostname === 'mobile-control-stop') {
    api.stopMobileControl(null).then(result => {
      renderMobileSync({ control: result.state })
      publishMobileSyncState()
    }).catch(error => { mobileSyncError.textContent = error.message })
  } else if (target.hostname === 'mobile-sync-toggle') {
    const enabled = target.searchParams.get('enabled') !== '0'
    api.setMobileSyncEnabled(enabled).then(state => {
      renderMobileSync(state)
      publishMobileSyncState()
    }).catch(error => {
      mobileSyncError.textContent = error.message
      publishMobileSyncState()
    })
  } else if (target.hostname === 'refresh-model-routing') {
    modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: true, error: '' } }
    publishModelRoutingState()
    Promise.all([api.getModelRouting(), api.getProviderMeters(false)]).then(([state, meters]) => {
      modelRoutingState = { ...state, meters: { ...meters, loading: false, error: '' }, saving: false, saved: false, error: '' }
      publishModelRoutingState()
    }).catch(error => {
      modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: false, error: error.message }, saving: false, saved: false, error: error.message }
      publishModelRoutingState()
    })
  } else if (target.hostname === 'refresh-provider-meters') {
    modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: true, error: '' } }
    publishModelRoutingState()
    api.getProviderMeters(true).then(meters => {
      modelRoutingState = { ...modelRoutingState, meters: { ...meters, loading: false, error: '' } }
      publishModelRoutingState()
    }).catch(error => {
      modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: false, error: error.message } }
      publishModelRoutingState()
    })
  } else if (target.hostname === 'save-model-routing') {
    modelRoutingState = { ...modelRoutingState, saving: true, saved: false, error: '' }
    publishModelRoutingState()
    api.saveModelRouting(window.harnessModelRoutingIntegration.createModelRoutingSavePayload({
      mainProvider: target.searchParams.get('mainProvider'),
      mainModel: target.searchParams.get('mainModel'),
      subInherit: target.searchParams.get('subInherit') !== '0',
      subProvider: target.searchParams.get('subProvider'),
      subModel: target.searchParams.get('subModel'),
      basePreset: modelRoutingState.basePreset
    })).then(state => {
      modelRoutingState = { ...state, meters: modelRoutingState.meters, saving: false, saved: true, error: '' }
      publishModelRoutingState()
    }).catch(error => {
      modelRoutingState = { ...modelRoutingState, saving: false, saved: false, error: error.message }
      publishModelRoutingState()
    })
  } else if (target.hostname === 'restore-appearance') {
    api.setTheme('official').then(() => api.setUiPreferences({ uiMode: 'official', reducedMotion: false, lowPerformance: false })).then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'set-theme') {
    api.setTheme(target.searchParams.get('id') || 'official').then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'set-ui-preferences') {
    api.setUiPreferences({
      uiMode: target.searchParams.get('uiMode') || appearanceState.uiMode || 'official',
      reducedMotion: target.searchParams.get('reducedMotion') === '1',
      lowPerformance: target.searchParams.get('lowPerformance') === '1'
    }).then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'save-custom-theme') {
    const fields = ['mode', 'accent', 'surface', 'text', 'wallpaperBrightness', 'wallpaperBlur', 'glassTransparency', 'borderStrength', 'readabilityStrength']
    api.saveCustomTheme(Object.fromEntries(fields.map(name => [name, target.searchParams.get(name)]))).then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'choose-theme-background') {
    api.chooseThemeBackground().then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'choose-wallpaper-engine') {
    api.chooseWallpaperEngine().then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  } else if (target.hostname === 'clear-theme-background') {
    api.clearThemeBackground().then(state => {
      appearanceState = state
      publishAppearanceState()
    })
  }
})

retryRuntime.addEventListener('click', () => {
  renderRuntimeState({ status: 'starting', detail: 'Restarting the official workbench…' })
  api.startRuntime({}).then(renderRuntimeState).catch(error => renderRuntimeState({ status: 'error', detail: error.message }))
})

skinQuickButton.addEventListener('click', openSkinPicker)
skinThemeTab.addEventListener('click', () => showSkinPickerPane('themes'))
skinWallpaperTab.addEventListener('click', () => { showSkinPickerPane('wallpapers'); renderWallpaperLibrary() })
skinModeTab.addEventListener('click', () => { showSkinPickerPane('modes'); renderUiModePicker() })
skinReducedMotion.addEventListener('change', async () => {
  appearanceState = await api.setUiPreferences({ reducedMotion: skinReducedMotion.checked })
  await publishAppearanceState()
  renderUiModePicker()
})
skinLowPerformance.addEventListener('change', async () => {
  appearanceState = await api.setUiPreferences({ lowPerformance: skinLowPerformance.checked })
  await publishAppearanceState()
  renderUiModePicker()
})
closeMobileSyncButton.addEventListener('click', closeMobileSync)
mobileSyncOverlay.addEventListener('click', event => {
  if (event.target === mobileSyncOverlay) closeMobileSync()
})
mobileSyncToggle.addEventListener('click', async () => {
  mobileSyncToggle.disabled = true
  mobileSyncError.textContent = ''
  try {
    renderMobileSync(await api.setMobileSyncEnabled(!(mobileSyncState.enabled && mobileSyncState.running)))
    await publishMobileSyncState()
    if (mobileSyncState.enabled && mobileSyncState.running && !mobileSyncState.devices?.length) await generateMobilePairing()
  } catch (error) { mobileSyncError.textContent = error.message }
  finally { mobileSyncToggle.disabled = false }
})
refreshMobilePairing.addEventListener('click', generateMobilePairing)
mobileRemoteToggle.addEventListener('change', async () => {
  mobileRemoteToggle.disabled = true
  mobileSyncError.textContent = ''
  try {
    renderMobileSync(await api.setMobileSyncRemoteEnabled(mobileRemoteToggle.checked))
    await publishMobileSyncState()
  } catch (error) {
    mobileSyncError.textContent = error.message
    mobileRemoteToggle.checked = !mobileRemoteToggle.checked
  } finally { mobileRemoteToggle.disabled = false }
})
mobileTransportPreference.addEventListener('change', async () => {
  mobileTransportPreference.disabled = true
  mobileSyncError.textContent = ''
  try {
    renderMobileSync(await api.setMobileSyncTransportPreference(mobileTransportPreference.value))
    await publishMobileSyncState()
  } catch (error) { mobileSyncError.textContent = error.message }
  finally { mobileTransportPreference.disabled = false }
})
mobileRelaySave.addEventListener('click', async () => {
  const value = mobileRelayUrlInput.value.trim()
  if (!value) {
    mobileRelayMessage.textContent = 'Enter the relay server domain, public IP, or wss:// address first.'
    mobileRelayUrlInput.focus()
    return
  }
  if (!mobileRelayApiAvailable()) {
    mobileRelayMessage.textContent = 'This version does not provide the personal relay save API. Upgrade and try again.'
    return
  }
  const url = /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `wss://${value}`
  relayTesting = true
  mobileRelaySave.disabled = true
  mobileRelayClear.disabled = true
  mobileRelayMessage.textContent = ''
  renderMobileRelayCard()
  try {
    const next = await mobileRelayApi.save(url)
    relayTesting = false
    renderMobileSync(next)
    await publishMobileSyncState()
    mobileRelayMessage.textContent = 'Saved. Regenerate the QR code and scan it again on paired phones to update the remote route. Newly paired phones will receive this configuration automatically.'
  } catch (error) {
    relayTesting = false
    renderMobileRelayCard()
    mobileRelayMessage.textContent = error?.message || 'Save or check failed. Verify the address, port 443, and trusted TLS certificate.'
  } finally { mobileRelaySave.disabled = false }
})
mobileRelayClear.addEventListener('click', async () => {
  if (!mobileRelayApiAvailable()) {
    mobileRelayMessage.textContent = 'This version does not provide the personal relay clear API. Upgrade and try again.'
    return
  }
  mobileRelayClear.disabled = true
  mobileRelayMessage.textContent = ''
  try {
    const next = await mobileRelayApi.clear()
    renderMobileSync(next)
    await publishMobileSyncState()
    mobileRelayMessage.textContent = 'Cleared and restored defaults. Regenerate the QR code and scan it again on paired phones to update the remote route. Newly paired phones will no longer receive the personal relay configuration.'
  } catch (error) {
    mobileRelayMessage.textContent = error?.message || 'Clear failed. Please try again later.'
  } finally { renderMobileRelayCard() }
})
stopMobileControl.addEventListener('click', async () => {
  stopMobileControl.disabled = true
  mobileSyncError.textContent = ''
  try {
    const result = await api.stopMobileControl(null)
    renderMobileSync({ control: result.state })
    await publishMobileSyncState()
  } catch (error) { mobileSyncError.textContent = error.message }
  finally { stopMobileControl.disabled = false }
})
copyMobileSyncUrl.addEventListener('click', async () => {
  if (!mobileSyncUrl.value) return
  await api.copyMobileSyncText(mobileSyncUrl.value)
  copyMobileSyncUrl.textContent = 'Copied'
  setTimeout(() => { copyMobileSyncUrl.textContent = 'Copy' }, 1200)
})
petQuickButton.addEventListener('click', () => {
  if (petPanel.classList.contains('hidden')) openPetPanel()
  else closePetPanel()
})
closePetPanelButton.addEventListener('click', closePetPanel)
document.addEventListener('pointerdown', event => {
  if (petPanel.classList.contains('hidden')) return
  if (petPanel.contains(event.target) || petQuickButton.contains(event.target)) return
  closePetPanel()
})
runtimeView.addEventListener('focus', closePetPanel)
petAwakeToggle.addEventListener('click', async () => {
  renderPetState(await api.setPetPreferences({ awake: !petState.preferences?.awake }))
})
petFeedButton.addEventListener('click', async () => {
  const inventory = petState.inventory || {}
  const kind = inventory.fragments > 0 ? 'fragments' : inventory.standard > 0 ? 'standard' : 'refined'
  renderPetState(await api.feedPet(kind))
})
petAutoFeed.addEventListener('change', async () => {
  renderPetState(await api.setPetPreferences({ autoFeed: petAutoFeed.checked }))
})
petAlwaysOnTop.addEventListener('change', async () => {
  renderPetState(await api.setPetPreferences({ alwaysOnTop: petAlwaysOnTop.checked }))
})
petProactive.addEventListener('change', async () => {
  renderPetState(await api.setPetPreferences({ proactive: petProactive.checked }))
})
petCompanionStyle.addEventListener('change', async () => {
  renderPetState(await api.setPetPreferences({ companionStyle: petCompanionStyle.value }))
})
closeSkinPickerButton.addEventListener('click', closeSkinPicker)
skinPickerOverlay.addEventListener('click', event => {
  if (event.target === skinPickerOverlay) closeSkinPicker()
})
updateLaterButton.addEventListener('click', closeUpdateReady)
updateReadyOverlay.addEventListener('click', event => {
  if (event.target === updateReadyOverlay) closeUpdateReady()
})
updateNoticeLater.addEventListener('click', closeUpdateNotice)
updateNoticeRelease.addEventListener('click', () => {
  const url = updateNoticeRelease.dataset.url
  if (url) api.openLink(url).catch(() => {})
})
updateNoticeInstall.addEventListener('click', async () => {
  updateNoticeOverlay.classList.add('hidden')
  updateNoticeOverlay.setAttribute('aria-hidden', 'true')
  if (pendingUpdateKind !== 'preview') {
    installUpdate()
    return
  }
  updateNoticeInstall.disabled = true
  updateNoticeInstall.textContent = 'Updating…'
  try {
    await api.applyPrPreviewUpdate()
  } catch (error) {
    prPreviewState = { ...prPreviewState, error: error.message }
    updateNoticeSummary.textContent = `PR preview update failed: ${error.message}`
    updateNoticeInstall.disabled = false
    updateNoticeInstall.textContent = 'Retry update'
    updateNoticeOverlay.classList.remove('hidden')
    updateNoticeOverlay.setAttribute('aria-hidden', 'false')
    await publishUpdateState()
  }
})
updateNoticeOverlay.addEventListener('click', event => {
  if (event.target === updateNoticeOverlay) closeUpdateNotice()
})
updateNowButton.addEventListener('click', async () => {
  updateNowButton.disabled = true
  updateNowButton.textContent = 'Closing…'
  updateLaterButton.disabled = true
  updateLaunchError.textContent = ''
  try {
    if (pendingUpdateKind === 'components') await api.applyComponentUpdates()
    else await api.launchReadyUpdate()
  } catch (error) {
    updateNowButton.disabled = false
    updateNowButton.textContent = pendingUpdateKind === 'components' ? 'Restart and apply' : 'Install now'
    updateLaterButton.disabled = false
    updateLaunchError.textContent = error.message
  }
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !petPanel.classList.contains('hidden')) closePetPanel()
  if (event.key === 'Escape' && !skinPickerOverlay.classList.contains('hidden')) closeSkinPicker()
  if (event.key === 'Escape' && !modelRoutingOverlay.classList.contains('hidden')) closeModelRouting()
  if (event.key === 'Escape' && !mobileSyncOverlay.classList.contains('hidden')) closeMobileSync()
  if (event.key === 'Escape' && !updateReadyOverlay.classList.contains('hidden')) closeUpdateReady()
  if (event.key === 'Escape' && !updateNoticeOverlay.classList.contains('hidden')) closeUpdateNotice()
})
restoreOfficialThemeButton.addEventListener('click', async () => {
  await skinPickerHost.apply(async () => {
    appearanceState = await api.setTheme('official')
    appearanceState = await api.setUiPreferences({ uiMode: 'official', reducedMotion: false, lowPerformance: false })
    await publishAppearanceState()
  })
})
skinChooseBackgroundButton.addEventListener('click', async () => {
  const before = JSON.stringify(appearanceState.wallpaperLibrary || {})
  wallpaperLibraryMessage('Choose an image or video to copy to the Harness wallpaper library…')
  try {
    await skinPickerHost.apply(async () => {
      appearanceState = await api.chooseThemeBackground()
      await publishAppearanceState()
      renderSkinPicker()
      const imported = JSON.stringify(appearanceState.wallpaperLibrary || {}) !== before
      if (!imported) wallpaperLibraryMessage('No new wallpaper was imported.')
      return imported
    }, Boolean)
  } catch (error) {
    wallpaperLibraryMessage(`Import failed: ${error.message}`, true)
  }
})
skinChooseWallpaperEngineButton.addEventListener('click', () => importCurrentWallpaperEngineProject())
skinBrowseWallpaperEngineButton.addEventListener('click', openWallpaperEnginePicker)
skinWallpaperEngineRescan.addEventListener('click', openWallpaperEnginePicker)
skinWallpaperEngineSearch.addEventListener('input', () => renderWallpaperEnginePicker())
skinWallpaperEngineSearchClear.addEventListener('click', () => {
  skinWallpaperEngineSearch.value = ''
  renderWallpaperEnginePicker()
  skinWallpaperEngineSearch.focus()
})
skinWallpaperEngineManual.addEventListener('click', async () => {
  disposeWallpaperEnginePreviews()
  skinWallpaperEnginePicker.classList.add('hidden')
  try {
    const before = JSON.stringify(appearanceState.wallpaperLibrary || {})
    await skinPickerHost.apply(async () => {
      appearanceState = await api.chooseWallpaperEngine()
      await publishAppearanceState()
      renderSkinPicker()
      const imported = JSON.stringify(appearanceState.wallpaperLibrary || {}) !== before
      if (!imported) wallpaperLibraryMessage('No new wallpaper was imported.')
      return imported
    }, Boolean)
  } catch (error) {
    wallpaperLibraryMessage(`Manual import failed: ${error.message}`, true)
  }
})
skinWallpaperEngineClose.addEventListener('click', () => {
  disposeWallpaperEnginePreviews()
  skinWallpaperEnginePicker.classList.add('hidden')
})
skinWallpaperEngineSync.addEventListener('click', async () => {
  skinWallpaperEngineSync.disabled = true
  skinWallpaperEngineSync.textContent = 'Reading project source…'
  try {
    appearanceState = await api.syncWallpaperEngine()
    await publishAppearanceState()
    renderSkinPicker()
    const sync = appearanceState.wallpaperEngineSync || {}
    wallpaperLibraryMessage(sync.changed
      ? 'The managed local copy was updated and the latest wallpaper was applied.'
      : ['unavailable', 'unreadable', 'source-unavailable'].includes(sync.reason)
        ? 'The project source cannot be synced. The saved local copy is still available.'
        : 'The local copy is already up to date.', ['unavailable', 'unreadable', 'source-unavailable'].includes(sync.reason))
    skinWallpaperEngineSync.textContent = 'Sync current project source'
  } catch (error) {
    wallpaperLibraryMessage(`Sync failed: ${error.message}; the local copy is unaffected.`, true)
    skinWallpaperEngineSync.textContent = 'Sync current project source'
    skinWallpaperEngineSync.disabled = false
  }
})
skinClearBackgroundButton.addEventListener('click', async () => {
  appearanceState = await api.clearThemeBackground()
  await publishAppearanceState()
  renderSkinPicker()
  wallpaperLibraryMessage('The current wallpaper has been disabled. Its card remains in the local library.')
})
let wallpaperAppearancePreviewFrame = 0
function previewWallpaperAppearance(name, value) {
  appearanceState = {
    ...appearanceState,
    themeId: 'custom',
    customTheme: { ...(appearanceState.customTheme || {}), [name]: value }
  }
  if (wallpaperAppearancePreviewFrame) return
  wallpaperAppearancePreviewFrame = requestAnimationFrame(() => {
    wallpaperAppearancePreviewFrame = 0
    publishAppearanceState().catch(() => {})
  })
}

async function persistWallpaperAppearance() {
  if (wallpaperAppearancePreviewFrame) {
    cancelAnimationFrame(wallpaperAppearancePreviewFrame)
    wallpaperAppearancePreviewFrame = 0
  }
  appearanceState = await api.saveCustomTheme(readShellCustomTheme())
  await publishAppearanceState()
  renderSkinPicker()
  wallpaperLibraryMessage('Wallpaper display settings saved.')
}

for (const [name, field] of Object.entries(customThemeRangeFields)) {
  const input = document.querySelector(field.input)
  input.addEventListener('input', () => {
    document.querySelector(field.output).textContent = `${input.value}${field.suffix}`
    previewWallpaperAppearance(name, Number(input.value))
  })
  input.addEventListener('change', () => persistWallpaperAppearance().catch(error => wallpaperLibraryMessage(`Failed to save display settings: ${error.message}`, true)))
}
skinApplyCustomButton.addEventListener('click', async () => {
  await skinPickerHost.apply(async () => {
    appearanceState = await api.saveCustomTheme(readShellCustomTheme())
    await publishAppearanceState()
  })
})
skinApplyWallpaperAppearance.addEventListener('click', async () => {
  await skinPickerHost.apply(async () => {
    await persistWallpaperAppearance()
  })
})
skinResetWallpaperAppearance.addEventListener('click', async () => {
  skinResetWallpaperAppearance.disabled = true
  try {
    const recommended = {}
    for (const [name, field] of Object.entries(customThemeRangeFields)) {
      recommended[name] = customThemeDefaults[name]
      const input = document.querySelector(field.input)
      input.value = String(customThemeDefaults[name])
      document.querySelector(field.output).textContent = `${customThemeDefaults[name]}${field.suffix}`
    }
    appearanceState = {
      ...appearanceState,
      themeId: 'custom',
      customTheme: { ...(appearanceState.customTheme || {}), ...recommended }
    }
    await publishAppearanceState()
    await persistWallpaperAppearance()
    wallpaperLibraryMessage('Recommended display settings restored and saved. The current wallpaper and theme colors are unchanged.')
  } catch (error) {
    wallpaperLibraryMessage(`Failed to restore recommended settings: ${error.message}`, true)
  } finally {
    skinResetWallpaperAppearance.disabled = false
  }
})
closeModelRoutingButton.addEventListener('click', closeModelRouting)
modelRoutingOverlay.addEventListener('click', event => {
  if (event.target === modelRoutingOverlay) closeModelRouting()
})
modelRoutingMainProvider.addEventListener('change', () => {
  modelRoutingDirty = true
  modelRoutingMainModel.value = ''
  renderModelRoutingPage()
})
modelRoutingMainModel.addEventListener('change', () => { modelRoutingDirty = true; renderModelRoutingPage() })
modelRoutingSubProvider.addEventListener('change', () => {
  modelRoutingDirty = true
  modelRoutingSubDraft = { provider: modelRoutingSubProvider.value, model: '' }
  renderModelRoutingPage()
})
modelRoutingSubModel.addEventListener('change', () => {
  modelRoutingDirty = true
  modelRoutingSubDraft = { provider: modelRoutingSubProvider.value, model: modelRoutingSubModel.value }
  renderModelRoutingPage()
})
modelRoutingSubInherit.addEventListener('click', () => {
  modelRoutingDirty = true
  setShellModelSubagentMode(true)
  renderModelRoutingPage()
})
modelRoutingSubIndependent.addEventListener('click', () => {
  modelRoutingDirty = true
  setShellModelSubagentMode(false)
  renderModelRoutingPage()
})
modelRoutingRefreshMeters.addEventListener('click', async () => {
  modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: true, error: '' } }
  renderShellModelMeters()
  try {
    const meters = await api.getProviderMeters(true)
    modelRoutingState = { ...modelRoutingState, meters: { ...meters, loading: false, error: '' } }
  } catch (error) {
    modelRoutingState = { ...modelRoutingState, meters: { ...(modelRoutingState.meters || {}), loading: false, error: error.message } }
  }
  renderShellModelMeters()
})
modelRoutingSave.addEventListener('click', async () => {
  modelRoutingState = { ...modelRoutingState, saving: true, saved: false, error: '' }
  renderModelRoutingPage()
  try {
    const saved = await api.saveModelRouting(window.harnessModelRoutingIntegration.createModelRoutingSavePayload({
      mainProvider: modelRoutingMainProvider.value.trim(),
      mainModel: modelRoutingMainModel.value.trim(),
      subInherit: modelRoutingSubInherit.getAttribute('aria-pressed') === 'true',
      subProvider: modelRoutingSubProvider.value.trim(),
      subModel: modelRoutingSubModel.value.trim(),
      basePreset: modelRoutingState.basePreset
    }))
    modelRoutingState = { ...saved, meters: modelRoutingState.meters, saving: false, saved: true, error: '' }
    modelRoutingDirty = false
  } catch (error) {
    modelRoutingState = { ...modelRoutingState, saving: false, saved: false, error: error.message }
  }
  renderModelRoutingPage()
})

terminalCloseButton.addEventListener('click', closeIntegratedTerminal)
terminalStartButton.addEventListener('click', () => startIntegratedTerminal())
terminalInterruptButton.addEventListener('click', interruptIntegratedTerminal)
terminalStopButton.addEventListener('click', () => stopIntegratedTerminal())
terminalClearButton.addEventListener('click', () => {
  terminalEmulator?.clear()
  terminalEmulator?.focus()
})
terminalResizeHandle.addEventListener('pointerdown', beginTerminalResize)
terminalResizeHandle.addEventListener('keydown', beginTerminalResize)
window.addEventListener('resize', fitIntegratedTerminal)
document.addEventListener('keydown', event => {
  if (event.ctrlKey && !event.altKey && !event.metaKey && event.key === '`') {
    event.preventDefault()
    toggleIntegratedTerminal()
  }
})
api.onTerminalEvent(event => applyTerminalEvent(event))
api.onTerminalToggle(() => toggleIntegratedTerminal())

api.onRuntimeState(renderRuntimeState)
api.onMobileSyncState(state => {
  renderMobileSync(state)
  publishMobileSyncState()
})
api.onComputerUseAuthorization(session => {
  if (computerUsePluginMutationPending) return
  computerUsePluginState = { loading: false, notice: '', error: '', session }
  publishComputerUsePluginState()
})
api.onPetState(renderPetState)
api.onUpdateResult(async result => {
  updateState = { ...updateState, ...result, checking: false, checkError: '' }
  pendingUpdateKind = 'installer'
  pendingComponentUpdate = null
  showComponentUpdateNotice(result.component)
  if (typeof api.getUnifiedUpdateState === 'function') {
    try {
      updateState = { ...updateState, ...(await api.getUnifiedUpdateState()) }
    } catch (error) {
      updateState = { ...updateState, installError: error.message || String(error) }
    }
  }
  await publishUpdateState()
})
api.onUpdateInstallProgress(progress => {
  const phase = String(progress?.phase || 'prepare')
  const busy = !['ready', 'current', 'error'].includes(phase)
  updateState = { ...updateState, installing: busy, installError: '', installProgress: { kind: 'desktop', id: 'desktop', ...progress } }
  publishUpdateState()
})
api.onComponentUpdateProgress(progress => {
  const phase = String(progress?.phase || 'prepare')
  const busy = !['ready', 'current', 'error'].includes(phase)
  updateState = { ...updateState, installing: busy, installError: '', installProgress: { kind: 'component', id: 'component', ...progress } }
  publishUpdateState()
})
api.onPrPreviewUpdateProgress(progress => {
  const phase = String(progress?.phase || 'prepare')
  const busy = phase !== 'error'
  prPreviewState = { ...prPreviewState, checking: busy && phase !== 'ready', progress, error: '' }
  updateState = { ...updateState, installing: busy, installError: '' }
  publishUpdateState()
})

async function startOfficialWorkspace() {
  distributionState = await api.getDistribution()
  updateState = { ...updateState, preferences: await api.getUpdatePreferences(), distribution: distributionState }
  if (typeof api.getUnifiedUpdateState === 'function') {
    try {
      updateState = { ...updateState, ...(await api.getUnifiedUpdateState()) }
    } catch (error) {
      updateState = { ...updateState, installError: error.message || String(error) }
    }
  }
  try {
    prPreviewState = { ...prPreviewState, ...(await api.getPrPreviewUpdateState()), error: '' }
  } catch (error) {
    prPreviewState = { ...prPreviewState, configured: false, error: error.message }
  }
  appearanceState = await api.getAppearance()
  petState = await api.getPetState()
  const [routing, meters, gitStatus] = await Promise.all([api.getModelRouting(), api.getProviderMeters(false), api.getGitRuntimeStatus()])
  modelRoutingState = { ...routing, meters: { ...meters, loading: false, error: '' }, saving: false, saved: false, error: '' }
  gitRuntimeState = { ...gitRuntimeState, ...gitStatus, loading: false }
  mobileSyncState = await api.getMobileSyncState()
  try {
    computerUsePluginState = { loading: false, notice: '', error: '', session: await api.getComputerUseState() }
  } catch (error) {
    computerUsePluginState = { ...computerUsePluginState, loading: false, error: error.message || String(error) }
  }
  await hydrateIntegratedTerminal()
  const themeAssets = await api.getThemeAssets()
  themeCatalog = themeIntegration.prepareCatalog(window.harnessDesktopThemes || [], themeAssets)
    .filter(theme => distributionState.nonCommercialContentAvailable || !theme.nonCommercial)
  petQuickButton.hidden = !distributionState.desktopPetAvailable
  if (!distributionState.desktopPetAvailable) petPanel.classList.add('hidden')
  applyShellTheme()
  applyShellUiMode()
  renderPetState()
  renderMobileSync()
  renderSkinPicker()
  const initial = await api.getRuntimeState()
  renderRuntimeState(initial)
  if (initial.status !== 'ready') renderRuntimeState(await api.startRuntime({}))
  if (prPreviewState.enabled && (prPreviewState.configured || prPreviewState.ready)) refreshPrPreviewState({ discover: true }).catch(() => {})
}

playStartupAnimation()
startOfficialWorkspace().catch(error => renderRuntimeState({ status: 'error', detail: error.message }))
