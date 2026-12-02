(() => {
  const api = window.desktopHarness
  const quickButton = document.querySelector('#browserQuickButton')
  const sidebar = document.querySelector('#browserSidebar')
  if (!api || !quickButton || !sidebar) return

  const closeButton = document.querySelector('#closeBrowserSidebar')
  const tabs = document.querySelector('#browserTabs')
  const newTabButton = document.querySelector('#browserNewTab')
  const resizeHandle = document.querySelector('#browserResizeHandle')
  const wideModeButton = document.querySelector('#browserWideMode')
  const historyButton = document.querySelector('#browserHistoryButton')
  const downloadsButton = document.querySelector('#browserDownloadsButton')
  const profileButton = document.querySelector('#browserProfileButton')
  const profilePanel = document.querySelector('#browserProfilePanel')
  const historyPanel = document.querySelector('#browserHistoryPanel')
  const downloadsPanel = document.querySelector('#browserDownloadsPanel')
  const historySearchForm = document.querySelector('#browserHistorySearchForm')
  const historySearch = document.querySelector('#browserHistorySearch')
  const historyResults = document.querySelector('#browserHistoryResults')
  const historyClearConfirm = document.querySelector('#browserHistoryClearConfirm')
  const historyClear = document.querySelector('#browserHistoryClear')
  const downloadResults = document.querySelector('#browserDownloadResults')
  const closeHistory = document.querySelector('#closeBrowserHistory')
  const closeDownloads = document.querySelector('#closeBrowserDownloads')
  const closeProfile = document.querySelector('#closeBrowserProfile')
  const backButton = document.querySelector('#browserBack')
  const forwardButton = document.querySelector('#browserForward')
  const reloadButton = document.querySelector('#browserReload')
  const stopButton = document.querySelector('#browserStop')
  const addressForm = document.querySelector('#browserAddressForm')
  const address = document.querySelector('#browserAddress')
  const goButton = document.querySelector('#browserGo')
  const loading = document.querySelector('#browserLoading')
  const statusText = document.querySelector('#browserStatusText')
  const profileOrigin = document.querySelector('#browserProfileOrigin')
  const loginState = document.querySelector('#browserLoginState')
  const pendingActions = document.querySelector('#browserPendingActions')
  const computerUseAuthorizationOverlay = document.querySelector('#computerUseAuthorizationOverlay')
  const computerUseAuthorizationClose = document.querySelector('#computerUseAuthorizationClose')
  const computerUseAuthorizationSession = document.querySelector('#computerUseAuthorizationSession')
  const computerUseAuthorizationForever = document.querySelector('#computerUseAuthorizationForever')
  const computerUseAuthorizationDecline = document.querySelector('#computerUseAuthorizationDecline')
  const computerUseAuthorizationStatus = document.querySelector('#computerUseAuthorizationStatus')
  const computerUseAuthorizationRefocus = document.querySelector('#computerUseAuthorizationRefocus')
  const clearSiteConfirm = document.querySelector('#browserClearSiteConfirm')
  const clearSite = document.querySelector('#browserClearSite')
  const clearAllConfirm = document.querySelector('#browserClearAllConfirm')
  const privacySummary = document.querySelector('#browserPrivacySummary')
  const clearAll = document.querySelector('#browserClearAll')
  let state = { visible: false, loading: false, url: '', origin: '', canGoBack: false, canGoForward: false, hasSiteData: false }

  // Browser status line: errors use role=alert; ordinary updates use role=status.
  // All status updates must pass through this function so a normal success never retains role=alert after an error.
  function setBrowserStatus(text, { error = false } = {}) {
    statusText.textContent = text || ''
    statusText.setAttribute('role', error ? 'alert' : 'status')
  }

  const modalOverlays = [
    '#storageOverlay', '#memoryOverlay', '#mobileSyncOverlay', '#skinPickerOverlay',
    '#computerUseAuthorizationOverlay', '#updateReadyOverlay', '#updateNoticeOverlay'
  ].map(selector => document.querySelector(selector)).filter(Boolean)

  function anotherOverlayVisible() {
    return modalOverlays.some(element => !element.classList.contains('hidden'))
  }

  const utilityPanels = [profilePanel, historyPanel, downloadsPanel]

  function activeUtilityPanel() {
    return utilityPanels.find(panel => !panel.classList.contains('hidden')) || null
  }

  async function syncNativeVisibility() {
    if (!state.visible) return
    const showPage = !activeUtilityPanel() && !anotherOverlayVisible()
    await api.setBrowserContentVisible(showPage).catch(() => {})
  }

  function formatBytes(value) {
    const bytes = Math.max(0, Number(value) || 0)
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 ** 2).toFixed(1)} MB`
  }

  function stateFromResult(result) {
    return result?.state || result || {}
  }

  async function showPanel(panel) {
    const opening = panel.classList.contains('hidden')
    for (const item of utilityPanels) item.classList.add('hidden')
    if (opening) panel.classList.remove('hidden')
    historyButton.setAttribute('aria-expanded', String(opening && panel === historyPanel))
    downloadsButton.setAttribute('aria-expanded', String(opening && panel === downloadsPanel))
    await syncNativeVisibility()
    if (!opening) return
    if (panel === historyPanel) {
      renderHistory((await api.searchBrowserHistory(historySearch.value)).entries || [])
      historySearch.focus()
    } else if (panel === downloadsPanel) {
      renderDownloads(state.downloads || [])
      closeDownloads.focus()
    }
  }

  function renderTabs(items = []) {
    tabs.replaceChildren()
    for (const item of items) {
      const tab = document.createElement('div')
      tab.className = 'browser-tab'
      tab.setAttribute('role', 'tab')
      tab.setAttribute('aria-selected', String(item.id === state.activeTabId))
      tab.dataset.tabId = item.id
      const title = document.createElement('span')
      title.className = 'browser-tab-title'
      title.textContent = item.title || 'New tab'
      title.title = item.url || item.title || 'New tab'
      title.addEventListener('click', async () => render(stateFromResult(await api.switchBrowserTab(item.id))))
      const close = document.createElement('button')
      close.className = 'browser-tab-close'
      close.type = 'button'
      close.textContent = '×'
      close.setAttribute('aria-label', `Close ${item.title || 'tab'}`)
      close.addEventListener('click', async event => {
        event.stopPropagation()
        render(stateFromResult(await api.closeBrowserTab(item.id)))
      })
      tab.append(title, close)
      tabs.append(tab)
    }
  }

  function renderHistory(entries = []) {
    historyResults.replaceChildren()
    if (!entries.length) {
      const empty = document.createElement('p'); empty.className = 'browser-utility-empty'; empty.textContent = 'No matching browsing history'; historyResults.append(empty); return
    }
    for (const entry of entries) {
      const row = document.createElement('article'); row.className = 'browser-utility-item'
      const title = document.createElement('strong'); title.textContent = entry.title || entry.url
      const url = document.createElement('span'); url.textContent = entry.url; url.title = entry.url
      const actions = document.createElement('div'); actions.className = 'browser-utility-actions'
      const reopen = document.createElement('button'); reopen.type = 'button'; reopen.textContent = 'Open'
      reopen.addEventListener('click', async () => { render(stateFromResult(await api.openBrowserHistory(entry.id))); await showPanel(historyPanel) })
      const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Remove'
      remove.addEventListener('click', async () => renderHistory((await api.removeBrowserHistory(entry.id)).entries || []))
      actions.append(reopen, remove); row.append(title, url, actions); historyResults.append(row)
    }
  }

  function renderDownloads(items = []) {
    downloadResults.replaceChildren()
    if (!items.length) {
      const empty = document.createElement('p'); empty.className = 'browser-utility-empty'; empty.textContent = 'No downloads in this session'; downloadResults.append(empty); return
    }
    for (const item of [...items].reverse()) {
      const row = document.createElement('article'); row.className = 'browser-utility-item'
      const title = document.createElement('strong'); title.textContent = item.filename || 'Downloaded file'
      const status = document.createElement('small')
      const labels = { progressing: 'Downloading', completed: 'Completed', cancelled: 'Cancelled', interrupted: 'Interrupted' }
      status.textContent = `${labels[item.state] || item.state || 'Waiting'} · ${formatBytes(item.receivedBytes)}${item.totalBytes ? ` / ${formatBytes(item.totalBytes)}` : ''}${item.modelInitiated ? ' · Started by model' : ''}`
      row.append(title, status)
      if (item.totalBytes > 0 && item.state === 'progressing') {
        const progress = document.createElement('progress'); progress.max = item.totalBytes; progress.value = Math.min(item.receivedBytes || 0, item.totalBytes); row.append(progress)
      }
      downloadResults.append(row)
    }
  }

  function setComputerUseAuthorizationBusy(busy) {
    for (const button of [computerUseAuthorizationClose, computerUseAuthorizationSession, computerUseAuthorizationForever, computerUseAuthorizationDecline]) {
      if (button) button.disabled = Boolean(busy)
    }
  }

  // Authorization refocus guard: when the authorization card is visible and the window is in or returns to the background, prevent the first
  // mouse click used to reactivate the window from accidentally choosing “Authorize this session” or “Authorize permanently.” That click only activates
  // the window and shows a notice; the user must click again to authorize. Keyboard activation (event.detail === 0) is always allowed.
  // “Deny” and “Close” are never treated as authorization and are never swallowed.
  let authorizationRefocusArmed = false
  let authorizationRefocusDisarmTimer = 0

  function isRefocusDisarmed() {
    return !authorizationRefocusArmed || computerUseAuthorizationOverlay.classList.contains('hidden')
  }

  function disarmAuthorizationRefocusGuard() {
    if (authorizationRefocusDisarmTimer) { clearTimeout(authorizationRefocusDisarmTimer); authorizationRefocusDisarmTimer = 0 }
    authorizationRefocusArmed = false
    delete computerUseAuthorizationOverlay.dataset.refocus
    if (computerUseAuthorizationRefocus) {
      computerUseAuthorizationRefocus.hidden = true
      computerUseAuthorizationRefocus.textContent = ''
    }
  }

  function armAuthorizationRefocusGuard() {
    if (computerUseAuthorizationOverlay.classList.contains('hidden')) return
    if (authorizationRefocusDisarmTimer) { clearTimeout(authorizationRefocusDisarmTimer); authorizationRefocusDisarmTimer = 0 }
    authorizationRefocusArmed = true
    computerUseAuthorizationOverlay.dataset.refocus = 'true'
    if (computerUseAuthorizationRefocus) {
      computerUseAuthorizationRefocus.hidden = false
      computerUseAuthorizationRefocus.textContent = 'The window was in the background. The first click only reactivates it and does not authorize access. Use Tab + Enter to operate directly with the keyboard.'
    }
  }

  function renderComputerUseAuthorization(session) {
    const pending = session?.authorization?.pending || null
    const wasHidden = computerUseAuthorizationOverlay.classList.contains('hidden')
    const hidden = !pending
    computerUseAuthorizationOverlay.classList.toggle('hidden', hidden)
    computerUseAuthorizationOverlay.setAttribute('aria-hidden', String(hidden))
    computerUseAuthorizationOverlay.dataset.requestId = pending?.id || ''
    if (hidden) {
      computerUseAuthorizationStatus.textContent = ''
      disarmAuthorizationRefocusGuard()
      setComputerUseAuthorizationBusy(false)
    } else if (wasHidden) {
      computerUseAuthorizationStatus.textContent = ''
      // When the card appears, apply the guard immediately based on current window focus; window blur will apply it again.
      if (document.hasFocus()) disarmAuthorizationRefocusGuard()
      else armAuthorizationRefocusGuard()
      setTimeout(() => {
        if (isRefocusDisarmed()) computerUseAuthorizationSession.focus()
      }, 0)
    }
    if (wasHidden !== hidden) syncNativeVisibility().catch(() => {})
  }

  // If the window loses focus while the authorization card is visible, the user will likely click the card to reactivate it.
  window.addEventListener('blur', () => {
    if (computerUseAuthorizationOverlay.classList.contains('hidden')) return
    // Re-arm even when already armed so a pending focus timer cannot disarm the
    // guard while the window is back in the background.
    armAuthorizationRefocusGuard()
  })

  // The focus event itself is not a safe signal (it fires before the refocus click), so release the guard after a delay
  // to let the capture-phase click handler below intercept a refocus click that actually comes from the card.
  window.addEventListener('focus', () => {
    if (isRefocusDisarmed()) return
    if (authorizationRefocusDisarmTimer) clearTimeout(authorizationRefocusDisarmTimer)
    authorizationRefocusDisarmTimer = setTimeout(() => {
      authorizationRefocusDisarmTimer = 0
      disarmAuthorizationRefocusGuard()
    }, 400)
  })

  function refocusTargetIsGrantButton(target) {
    if (!target || typeof target.closest !== 'function') return false
    return Boolean(target.closest('#computerUseAuthorizationSession,#computerUseAuthorizationForever'))
  }

  // Capture-phase pointerdown: while the guard is active, do not block the event; only bring the window to the foreground.
  // The click is swallowed by the capture-phase click handler below, avoiding cases where pointerdown alone
  // cannot guarantee that click will not fire.
  computerUseAuthorizationOverlay.addEventListener('pointerdown', event => {
    if (isRefocusDisarmed()) return
    if (event.pointerType && event.pointerType !== 'mouse') return
    if (!refocusTargetIsGrantButton(event.target)) return
    window.focus()
  }, true)

  // Capture-phase click: swallow the first mouse click on an authorization button while the guard is active (event.detail > 0).
  // Deny/Close are unaffected; keyboard activation (event.detail === 0) is always allowed.
  computerUseAuthorizationOverlay.addEventListener('click', event => {
    if (isRefocusDisarmed()) return
    if (!(event.detail > 0)) return // Allow keyboard-triggered click (Enter/Space)
    if (!refocusTargetIsGrantButton(event.target)) return // Never swallow Deny/Close
    event.preventDefault()
    event.stopPropagation()
    disarmAuthorizationRefocusGuard()
    window.focus()
    computerUseAuthorizationStatus.textContent = 'The window has been reactivated. Click again to choose an authorization scope (or use Tab + Enter).'
  }, true)

  function renderComputerUse(value) {
    renderComputerUseAuthorization(value)
  }

  async function resolveComputerUseAuthorization(scope) {
    setComputerUseAuthorizationBusy(true)
    computerUseAuthorizationStatus.textContent = scope === 'forever' ? 'Saving permanent authorization…' : 'Enabling authorization for this session…'
    try {
      renderComputerUse(await api.authorizeComputerUse(scope))
      setBrowserStatus(scope === 'forever'
        ? 'Browser control and Computer Use are permanently enabled and will be restored after restart.'
        : 'Browser control and Computer Use have been authorized for this session.')
    } catch (error) {
      computerUseAuthorizationStatus.textContent = error.message || String(error)
    } finally {
      setComputerUseAuthorizationBusy(false)
    }
  }

  async function declineComputerUseAuthorization() {
    setComputerUseAuthorizationBusy(true)
    try {
      renderComputerUse(await api.declineComputerUseAuthorization())
      setBrowserStatus('The current Computer Use authorization request was denied.')
    } catch (error) {
      computerUseAuthorizationStatus.textContent = error.message || String(error)
    } finally {
      setComputerUseAuthorizationBusy(false)
    }
  }

  function render(next) {
    const hadAttention = state.attentionRequired === true
    state = { ...state, ...next }
    const visible = state.visible === true
    const resetting = state.profileResetting === true
    const workspace = window.harnessDesktopRightWorkspace
    if (workspace) {
      workspace.syncBrowserState(state)
      if (!hadAttention && state.attentionRequired === true) workspace.openMode('browser', { nativeAlreadyVisible: true }).catch(() => {})
    } else {
      sidebar.classList.toggle('hidden', !visible)
      sidebar.setAttribute('aria-hidden', String(!visible))
      quickButton.setAttribute('aria-expanded', String(visible))
      document.body.classList.toggle('browser-sidebar-open', visible)
    }
    if (Number.isFinite(Number(state.panelWidth))) document.documentElement.style.setProperty('--browser-panel-width', `${Number(state.panelWidth)}px`)
    wideModeButton.setAttribute('aria-pressed', String(state.wideMode === true))
    wideModeButton.textContent = state.wideMode ? '▣' : '□'
    wideModeButton.setAttribute('aria-label', state.wideMode ? 'Exit wide review mode' : 'Enter wide review mode')
    renderTabs(state.tabs || [])
    renderDownloads(state.downloads || [])
    if (!historyPanel.classList.contains('hidden') && Array.isArray(state.history) && !historySearch.value.trim()) renderHistory(state.history)
    loading.classList.toggle('is-loading', state.loading === true)
    backButton.disabled = resetting || !state.canGoBack
    forwardButton.disabled = resetting || !state.canGoForward
    reloadButton.disabled = resetting
    stopButton.disabled = resetting
    address.disabled = resetting
    goButton.disabled = resetting
    clearSiteConfirm.disabled = resetting
    clearAllConfirm.disabled = resetting
    clearSite.disabled = resetting || !clearSiteConfirm.checked
    clearAll.disabled = resetting || !clearAllConfirm.checked
    reloadButton.textContent = state.loading ? '×' : '↻'
    reloadButton.setAttribute('aria-label', state.loading ? 'Stop loading' : 'Refresh')
    if (document.activeElement !== address && state.url) address.value = state.url
    profileOrigin.textContent = state.origin || 'No site open yet'
    loginState.textContent = state.hasSiteData ? 'This site’s session data is stored in the isolated profile' : 'No cookies detected for this site'
    const auditCount = Number(state.audit?.count) || 0
    const control = state.control || {}
    const sharedState = control.active
      ? `Shared control enabled (${control.scope === 'forever' ? 'permanent authorization' : 'this-session authorization'})`
      : control.granted
        ? 'Shared control has stopped; authorization is still valid'
        : 'Waiting for shared Computer Use authorization'
    const browserSessionState = state.session?.surface === 'background'
      ? 'Browser session is running in the background (CDP/DOM structured channel)'
      : state.session?.surface === 'visible'
        ? 'Browser session is previewed in the right pane (CDP/DOM structured channel)'
        : state.session?.surface === 'unavailable'
          ? 'Browser tab is no longer valid. Refresh it or open a new tab'
          : 'Browser session will start in the background on the first model navigation'
    const attention = state.attentionRequired ? '; a critical action is waiting for your allow/deny decision' : ''
    privacySummary.textContent = `${sharedState}; ordinary public web browsing does not require per-domain authorization; ${browserSessionState}; this run retains ${auditCount} redacted audit metadata record(s)${attention}.`
    pendingActions.replaceChildren()
    for (const pending of state.pendingConfirmations || []) {
      const row = document.createElement('div')
      const text = document.createElement('span')
      text.textContent = `${pending.action} · ${pending.summary || pending.origin}`
      if (pending.confirmed) {
        const allowed = document.createElement('strong')
        allowed.textContent = 'Allowed. Waiting for the model to continue'
        row.append(text, allowed)
      } else {
        const confirm = document.createElement('button')
        confirm.textContent = 'Allow once'
        confirm.addEventListener('click', async () => { await api.confirmBrowserModelAction(pending.id); render(await api.getBrowserState()) })
        const reject = document.createElement('button')
        reject.textContent = 'Deny'
        reject.addEventListener('click', async () => { await api.rejectBrowserModelAction(pending.id); render(await api.getBrowserState()) })
        row.append(text, confirm, reject)
      }
      pendingActions.append(row)
    }
    setBrowserStatus(resetting ? 'Securely resetting the isolated profile. Browsing and model actions are paused…' : state.error || (state.title ? `${state.title} · isolated profile` : 'Isolated profile · sign in directly'), { error: !resetting && Boolean(state.error) })
  }

  async function open() {
    try {
      const workspace = window.harnessDesktopRightWorkspace
      if (workspace) {
        await workspace.openMode('browser')
        render(await api.getBrowserState())
      } else render(await api.setBrowserVisible(true))
      await syncNativeVisibility()
      address.focus()
      address.select()
    } catch (error) {
      setBrowserStatus(error.message || String(error), { error: true })
    }
  }

  async function close() {
    for (const panel of utilityPanels) panel.classList.add('hidden')
    historyButton.setAttribute('aria-expanded', 'false')
    downloadsButton.setAttribute('aria-expanded', 'false')
    const workspace = window.harnessDesktopRightWorkspace
    if (workspace) await workspace.close('browser-close')
    else render(await api.setBrowserVisible(false).catch(() => ({ visible: false })))
    quickButton.focus()
  }

  async function navigate() {
    const value = address.value.trim()
    if (!value) return
    goButton.disabled = true
    setBrowserStatus('Opening…')
    try { render(await api.navigateBrowser(value)) }
    catch (error) { setBrowserStatus(error.message || String(error), { error: true }) }
    finally { goButton.disabled = false }
  }

  quickButton.addEventListener('click', () => {
    const workspace = window.harnessDesktopRightWorkspace
    if (!workspace) return open()
    if (workspace.controller?.isOpen()) return close()
    return workspace.openHome?.() || open()
  })
  if (!window.harnessDesktopRightWorkspace) closeButton.addEventListener('click', close)
  newTabButton.addEventListener('click', async () => {
    render(stateFromResult(await api.newBrowserTab('')))
    address.focus()
    address.select()
  })
  wideModeButton.addEventListener('click', async () => render(await api.setBrowserWideMode(!state.wideMode)))
  historyButton.addEventListener('click', () => showPanel(historyPanel))
  downloadsButton.addEventListener('click', () => showPanel(downloadsPanel))
  closeHistory.addEventListener('click', () => showPanel(historyPanel))
  closeDownloads.addEventListener('click', () => showPanel(downloadsPanel))
  historySearchForm.addEventListener('submit', async event => {
    event.preventDefault()
    renderHistory((await api.searchBrowserHistory(historySearch.value)).entries || [])
  })
  historyClearConfirm.addEventListener('change', () => { historyClear.disabled = !historyClearConfirm.checked })
  historyClear.addEventListener('click', async () => {
    if (!historyClearConfirm.checked) return
    render(await api.clearBrowserHistory({ confirmed: true }))
    historyClearConfirm.checked = false
    historyClear.disabled = true
    renderHistory([])
    setBrowserStatus('Browsing history cleared.')
  })
  let resizing = false
  resizeHandle.addEventListener('pointerdown', event => {
    resizing = true
    resizeHandle.setPointerCapture?.(event.pointerId)
    event.preventDefault()
  })
  resizeHandle.addEventListener('pointermove', event => {
    if (!resizing) return
    document.documentElement.style.setProperty('--browser-panel-width', `${Math.max(360, Math.min(1200, window.innerWidth - event.clientX))}px`)
  })
  resizeHandle.addEventListener('pointerup', async event => {
    if (!resizing) return
    resizing = false
    resizeHandle.releasePointerCapture?.(event.pointerId)
    render(await api.setBrowserPanelWidth(window.innerWidth - event.clientX))
  })
  resizeHandle.addEventListener('keydown', async event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const delta = event.key === 'ArrowLeft' ? 24 : -24
    render(await api.setBrowserPanelWidth((Number(state.panelWidth) || 640) + delta))
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !computerUseAuthorizationOverlay.classList.contains('hidden')) {
      event.preventDefault()
      declineComputerUseAuthorization()
      return
    }
    if (!(event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'b')) return
    event.preventDefault()
    const workspace = window.harnessDesktopRightWorkspace
    if (workspace?.controller?.isOpen() && workspace.controller.getActiveModeId() === 'browser') close()
    else open()
  })
  addressForm.addEventListener('submit', event => { event.preventDefault(); navigate() })
  goButton.addEventListener('click', navigate)
  backButton.addEventListener('click', async () => render(await api.browserBack()))
  forwardButton.addEventListener('click', async () => render(await api.browserForward()))
  reloadButton.addEventListener('click', async () => render(state.loading ? await api.stopBrowser() : await api.reloadBrowser()))
  stopButton.addEventListener('click', async () => render(await api.stopBrowser()))
  profileButton.addEventListener('click', async () => {
    await showPanel(profilePanel)
    if (profilePanel.classList.contains('hidden')) return profileButton.focus()
    clearSiteConfirm.checked = false
    clearAllConfirm.checked = false
    clearSite.disabled = true
    clearAll.disabled = true
    closeProfile.focus()
  })
  closeProfile.addEventListener('click', async () => {
    await showPanel(profilePanel)
    profileButton.focus()
  })
  computerUseAuthorizationSession.addEventListener('click', () => resolveComputerUseAuthorization('session'))
  computerUseAuthorizationForever.addEventListener('click', () => resolveComputerUseAuthorization('forever'))
  computerUseAuthorizationDecline.addEventListener('click', declineComputerUseAuthorization)
  computerUseAuthorizationClose.addEventListener('click', declineComputerUseAuthorization)
  clearSiteConfirm.addEventListener('change', () => { clearSite.disabled = state.profileResetting === true || !clearSiteConfirm.checked })
  clearAllConfirm.addEventListener('change', () => { clearAll.disabled = state.profileResetting === true || !clearAllConfirm.checked })
  clearSite.addEventListener('click', async () => {
    if (!clearSiteConfirm.checked) return
    clearSite.disabled = true
    try {
      render(await api.clearBrowserSiteData({ confirmed: true }))
      clearSiteConfirm.checked = false
      setBrowserStatus('Sign-in data for the current site was cleared.')
    } catch (error) {
      setBrowserStatus(error.message || String(error), { error: true })
      clearSite.disabled = !clearSiteConfirm.checked
    }
  })
  clearAll.addEventListener('click', async () => {
    if (!clearAllConfirm.checked) return
    clearAll.disabled = true
    try {
      render(await api.clearAllBrowserData({ confirmed: true }))
      clearAllConfirm.checked = false
      setBrowserStatus('The isolated browser profile was reset.')
    } catch (error) {
      setBrowserStatus(error.message || String(error), { error: true })
      clearAll.disabled = !clearAllConfirm.checked
    }
  })

  for (const element of modalOverlays) {
    new MutationObserver(syncNativeVisibility).observe(element, { attributes: true, attributeFilter: ['class'] })
  }
  if (typeof api.onComputerUseAuthorization === 'function') api.onComputerUseAuthorization(renderComputerUse)
  api.getComputerUseState().then(renderComputerUse).catch(() => {})
  api.onBrowserState(render)
  api.getBrowserState().then(render).catch(() => {})

  window.harnessDesktopBrowserSidebar = Object.freeze({ open, close, setStatus: setBrowserStatus })
})()
