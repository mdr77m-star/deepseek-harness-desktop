(() => {
  'use strict'

  const api = window.desktopHarness
  const factory = window.HarnessRightWorkspace
  const deviceFactory = window.HarnessDeviceWorkspace
  const host = document.querySelector('#browserSidebar')
  const slot = document.querySelector('#rightWorkspaceSlot')
  const runtimeView = document.querySelector('#runtimeView')
  if (!api || !factory || !host || !slot || !runtimeView) return

  const title = document.querySelector('#rightWorkspaceTitle')
  const back = document.querySelector('#rightWorkspaceBack')
  const close = document.querySelector('#closeBrowserSidebar')
  const quickButton = document.querySelector('#browserQuickButton')
  const modeButtons = [...document.querySelectorAll('[data-right-workspace-mode]')]
  const browserOnly = [...document.querySelectorAll('.right-workspace-browser-only')]
  let context = { sessionId: '' }
  let filesQuery = ''
  let schedulesQuery = ''
  let filesSnapshot = null
  let schedulesSnapshot = null
  let schedulesValidator = null
  let schedulesRequestRevision = 0
  let requestedBrowserContentVisible = null
  let browserRestorePending = true
  let browserIntentLane = Promise.resolve()
  let browserIntentReadyTimer = 0
  const quickButtonDefaultTitle = quickButton?.getAttribute('title') || 'Toggle right workspace'

  function setBrowserContentVisible(visible) {
    const next = Boolean(visible)
    if (requestedBrowserContentVisible === next) return
    requestedBrowserContentVisible = next
    api.setBrowserContentVisible(next).catch(() => {
      if (requestedBrowserContentVisible === next) requestedBrowserContentVisible = null
    })
  }

  function element(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  function button(text, className, onClick) {
    const node = element('button', className, text)
    node.type = 'button'
    if (onClick) node.addEventListener('click', onClick)
    return node
  }

  function homeIcon(kind) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.classList.add('right-workspace-home-icon')
    svg.setAttribute('viewBox', '0 0 16 16')
    svg.setAttribute('fill', 'none')
    svg.setAttribute('aria-hidden', 'true')
    const shape = (tag, attributes) => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
      for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value)
      svg.append(node)
    }
    if (kind === 'files') {
      shape('path', { d: 'M1.75 4.5c0-.69.56-1.25 1.25-1.25h2.9l1.4 1.5H13c.69 0 1.25.56 1.25 1.25v5.25c0 .69-.56 1.25-1.25 1.25H3c-.69 0-1.25-.56-1.25-1.25V4.5Z', stroke: 'currentColor', 'stroke-width': '1.2', 'stroke-linejoin': 'round' })
    } else if (kind === 'browser') {
      shape('circle', { cx: '8', cy: '8', r: '6', stroke: 'currentColor', 'stroke-width': '1.2' })
      shape('path', { d: 'M2.15 8h11.7M8 2c1.65 1.62 2.48 3.62 2.48 6S9.65 12.38 8 14C6.35 12.38 5.52 10.38 5.52 8S6.35 3.62 8 2Z', stroke: 'currentColor', 'stroke-width': '1.05' })
    } else if (kind === 'devices') {
      shape('rect', { x: '1.5', y: '2.5', width: '9', height: '7', rx: '1.2', stroke: 'currentColor', 'stroke-width': '1.2' })
      shape('path', { d: 'M4.5 13h3M6 9.5V13', stroke: 'currentColor', 'stroke-width': '1.2', 'stroke-linecap': 'round' })
      shape('rect', { x: '11.5', y: '5', width: '3', height: '7.5', rx: '0.8', stroke: 'currentColor', 'stroke-width': '1.1' })
    } else {
      shape('circle', { cx: '8', cy: '8', r: '6', stroke: 'currentColor', 'stroke-width': '1.2' })
      shape('path', { d: 'M8 4.35v3.9l2.65 1.55', stroke: 'currentColor', 'stroke-width': '1.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    }
    return svg
  }

  function createHomeView() {
    const view = element('section', 'right-workspace-pane right-workspace-home')
    view.id = 'rightWorkspaceHomePane'
    view.setAttribute('aria-label', 'Right workspace home')
    view.append(element('h2', 'visually-hidden', 'Open workspace tools'))
    const actions = element('div', 'right-workspace-home-actions')
    const primaryKey = /mac/i.test(navigator.platform || '') ? '⌘' : 'Ctrl'
    const items = [
      { id: 'files', label: 'Files', icon: 'files', shortcut: `${primaryKey}+P`, ariaShortcut: 'Control+P Meta+P' },
      { id: 'browser', label: 'Browser', icon: 'browser', shortcut: `${primaryKey}+T`, ariaShortcut: 'Control+T Meta+T' },
      { id: 'schedules', label: 'Scheduled', icon: 'schedules', shortcut: `${primaryKey}+Shift+A`, ariaShortcut: 'Control+Shift+A Meta+Shift+A' },
      { id: 'devices', label: 'Devices', icon: 'devices', shortcut: `${primaryKey}+Shift+D`, ariaShortcut: 'Control+Shift+D Meta+Shift+D' }
    ]
    for (const item of items) {
      const action = button(undefined, 'right-workspace-home-action', () => openMode(item.id, { push: true }))
      action.dataset.rightWorkspaceHomeAction = item.id
      action.setAttribute('aria-keyshortcuts', item.ariaShortcut)
      action.append(homeIcon(item.icon), element('span', 'right-workspace-home-label', item.label), element('kbd', 'right-workspace-home-shortcut', item.shortcut))
      actions.append(action)
    }
    view.append(actions)
    return view
  }

  function statusPanel(text, error = false) {
    const node = element('div', `right-workspace-status${error ? ' is-error' : ''}`, text)
    node.setAttribute(error ? 'role' : 'aria-live', error ? 'alert' : 'polite')
    return node
  }

  function createBrowserView() {
    const view = element('section', 'right-workspace-pane right-workspace-browser-pane')
    view.id = 'rightWorkspaceBrowserPane'
    view.setAttribute('aria-label', 'Browser')
    const children = [
      document.querySelector('.browser-tab-strip'),
      document.querySelector('.browser-toolbar'),
      document.querySelector('#browserHistoryPanel'),
      document.querySelector('#browserDownloadsPanel'),
      document.querySelector('#browserProfilePanel'),
      document.querySelector('.browser-sidebar-footer')
    ]
    for (const child of children) if (child) view.append(child)
    return view
  }

  const homeView = createHomeView()
  const filesView = element('section', 'right-workspace-pane right-workspace-data-pane')
  filesView.id = 'rightWorkspaceFilesPane'
  filesView.setAttribute('aria-labelledby', 'rightWorkspaceFilesHeading')
  const schedulesView = element('section', 'right-workspace-pane right-workspace-data-pane')
  schedulesView.id = 'rightWorkspaceSchedulesPane'
  schedulesView.setAttribute('aria-labelledby', 'rightWorkspaceSchedulesHeading')
  const documentView = element('section', 'right-workspace-pane right-workspace-document-pane')
  documentView.id = 'rightWorkspaceDocumentPane'
  documentView.setAttribute('aria-label', 'Document preview')
  const browserView = createBrowserView()
  const deviceWorkspace = deviceFactory?.create({ api })
  const devicesView = deviceWorkspace?.view || statusPanel('The device panel could not be loaded.', true)

  const controller = factory.create({
    host,
    slotEl: slot,
    titleEl: title,
    backEl: back,
    closeEl: close,
    mount: false,
    bindShortcut: true,
    closeOnEscape: true,
    ariaLabel: 'Right workspace'
  })
  controller.registerMode({ id: 'home', title: 'Workspace', view: homeView })
  controller.registerMode({ id: 'browser', title: 'Browser', view: browserView })
  controller.registerMode({ id: 'files', title: 'Files', view: filesView })
  controller.registerMode({ id: 'schedules', title: 'Scheduled', view: schedulesView })
  controller.registerMode({ id: 'devices', title: 'Devices', view: devicesView })
  controller.registerMode({ id: 'document', title: 'Document preview', view: documentView })
  controller.replace('browser')
  controller.close()

  function formatSize(value) {
    const bytes = Number(value) || 0
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }

  function formatDate(value) {
    try { return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) } catch { return String(value || '') }
  }

  function activeSessionId() {
    return typeof context.sessionId === 'string' ? context.sessionId : ''
  }

  // Preserve the pane's vertical reading position across filter/refresh
  // re-renders. Capture only while a real, scrollable list is on screen (an
  // active same-view re-render); never on empty, first render, or mode switch.
  const pendingDataScroll = { files: null, schedules: null }

  function dataScrollView(kind) {
    return kind === 'schedules' ? schedulesView : filesView
  }

  function captureDataScroll(kind) {
    const view = dataScrollView(kind)
    pendingDataScroll[kind] = view.scrollHeight > view.clientHeight ? view.scrollTop : null
  }

  // Apply (and clear) a previously preserved scrollTop only when a list was
  // actually rendered; empty/loading/error/first-render states fall back to 0.
  function applyDataScroll(kind, hasList) {
    const view = dataScrollView(kind)
    const pending = pendingDataScroll[kind]
    pendingDataScroll[kind] = null
    view.scrollTop = hasList && pending !== null ? Math.min(pending, Math.max(0, view.scrollHeight - view.clientHeight)) : 0
  }

  async function resource(kind, payload = {}) {
    const sessionId = activeSessionId()
    if (!sessionId) throw Object.assign(new Error('Open or resume a session before using this panel.'), { code: 'RIGHT_WORKSPACE_NO_SESSION' })
    return api.getRightWorkspaceResource(kind, { ...payload, sessionId })
  }

  function dataHeader(id, titleText, hint, query, onQuery, onRefresh) {
    const fragment = document.createDocumentFragment()
    const heading = element('div', 'right-workspace-data-heading')
    const copy = element('div')
    copy.append(element('h2', '', titleText), element('p', '', hint))
    const refresh = button('Refresh', 'right-workspace-secondary', onRefresh)
    heading.append(copy, refresh)
    const search = element('label', 'right-workspace-search')
    const searchText = element('span', 'visually-hidden', `Search ${titleText}`)
    const input = element('input')
    input.id = id
    input.type = 'search'
    input.maxLength = 200
    input.placeholder = `Search ${titleText}`
    input.value = query
    input.addEventListener('input', event => onQuery(event.target.value))
    search.append(searchText, input)
    fragment.append(heading, search)
    return fragment
  }

  function renderFiles(opts = {}) {
    if (opts.preserve) captureDataScroll('files')
    filesView.replaceChildren()
    filesView.append(dataHeader('rightWorkspaceFilesSearch', 'Files', 'View files uploaded to the current session workspace. Text and common media can be previewed, standalone HTML can be sandboxed, and other file types can be downloaded or opened with a system app.', filesQuery, value => {
      filesQuery = value
      renderFiles({ preserve: true })
      document.querySelector('#rightWorkspaceFilesSearch')?.focus({ preventScroll: true })
    }, () => loadFiles({ preserve: true })))
    if (!activeSessionId()) {
      filesView.append(statusPanel('The current session has not been identified. Open or resume a session first.'))
      applyDataScroll('files', false)
      return
    }
    if (!filesSnapshot) {
      filesView.append(statusPanel('Loading files…'))
      applyDataScroll('files', false)
      return
    }
    if (filesSnapshot.error) {
      filesView.append(statusPanel(filesSnapshot.error, true))
      applyDataScroll('files', false)
      return
    }
    const needle = filesQuery.trim().toLocaleLowerCase()
    const rows = (filesSnapshot.files || []).filter(file => !needle || String(file.path || '').toLocaleLowerCase().includes(needle))
    if (!rows.length) {
      filesView.append(statusPanel(needle ? 'No matching files.' : 'No files have been uploaded yet. Use the paperclip in the conversation composer to add files.'))
      applyDataScroll('files', false)
      return
    }
    const list = element('div', 'right-workspace-list')
    for (const file of rows) {
      const row = element('article', 'right-workspace-row')
      const open = button(file.name || file.path, 'right-workspace-row-main', () => openDocument(file.path))
      const meta = element('span', 'right-workspace-row-meta', `${formatSize(file.size)} · ${formatDate(file.modifiedAt)}`)
      open.prepend(element('span', 'right-workspace-file-mark', '▤'))
      const body = element('div', 'right-workspace-row-copy')
      body.append(open, meta)
      row.append(body, button('Preview', 'right-workspace-secondary', () => openDocument(file.path)))
      list.append(row)
    }
    filesView.append(list)
    applyDataScroll('files', true)
  }

  async function loadFiles(opts = {}) {
    // On a preserve refresh keep the current list on screen until the request
    // resolves; only a fresh entry (mode switch / hydration) shows the loading
    // state so the final data render can capture the still-visible old scrollTop.
    if (!opts.preserve) {
      filesSnapshot = null
      renderFiles()
    }
    try { filesSnapshot = await resource('files') }
    catch (error) { filesSnapshot = { error: error.message || String(error), files: [] } }
    renderFiles(opts.preserve ? { preserve: true } : {})
  }

  function safePreviewSource(file) {
    const value = String(file.contentUrl || file.dataUrl || '')
    if (file.previewKind === 'image' && /^data:image\/(?:avif|bmp|gif|jpeg|png|webp|x-icon);base64,/iu.test(value)) return value
    try {
      const parsed = new URL(value)
      if (parsed.protocol === 'http:' && ['127.0.0.1', 'localhost', '::1', '[::1]'].includes(parsed.hostname.toLowerCase())) return parsed.toString()
    } catch {}
    return ''
  }

  function documentOpenAction(file, fallbackPath) {
    if (!file.openable && !file.contentUrl) return null
    const local = !file.contentUrl && typeof file.path === 'string' && file.path
    const action = button('Open with system app or reveal', 'right-workspace-secondary')
    action.setAttribute('aria-live', 'polite')
    action.addEventListener('click', async () => {
      const original = action.textContent
      action.disabled = true
      action.setAttribute('aria-busy', 'true')
      action.textContent = 'Processing securely…'
      try {
        const result = local
          ? await api.openLocal(file.path)
          : await api.openRightWorkspaceFile({ sessionId: activeSessionId(), path: file.path || fallbackPath, name: file.name || 'workspace-file' })
        action.textContent = String(result?.action || '').startsWith('reveal') ? 'Revealed in folder' : 'Opened'
      } catch (error) {
        action.textContent = error?.message || 'Open failed'
        action.classList.add('is-error')
      } finally {
        action.setAttribute('aria-busy', 'false')
        setTimeout(() => {
          action.disabled = false
          action.textContent = original
          action.classList.remove('is-error')
        }, 2400)
      }
    })
    return action
  }

  function renderDocument(file, fallbackPath) {
    documentView.classList.remove('is-interactive')
    documentView.replaceChildren()
    const header = element('header', 'right-workspace-document-header')
    const identity = element('div', 'right-workspace-document-identity')
    identity.append(element('strong', '', file.path || fallbackPath), element('span', '', formatSize(file.size)))
    const actions = element('div', 'right-workspace-document-actions')
    const openAction = documentOpenAction(file, fallbackPath)
    if (openAction) actions.append(openAction)
    header.append(identity, actions)
    documentView.append(header)

    const previewKind = file.previewKind || (file.previewable ? 'text' : '')
    const source = safePreviewSource({ ...file, previewKind })
    if (file.previewable && source && previewKind === 'image') {
      const image = element('img', 'right-workspace-document-image')
      image.src = source
      image.alt = file.name || 'Image preview'
      image.addEventListener('error', () => image.replaceWith(statusPanel('Image decoding failed. You can open it with a system app.')), { once: true })
      documentView.append(image)
      return
    }
    if (file.previewable && source && previewKind === 'audio') {
      const audio = element('audio', 'right-workspace-document-audio')
      audio.src = source
      audio.controls = true
      audio.preload = 'metadata'
      documentView.append(audio)
      return
    }
    if (file.previewable && source && previewKind === 'video') {
      const video = element('video', 'right-workspace-document-video')
      video.src = source
      video.controls = true
      video.preload = 'metadata'
      documentView.append(video)
      return
    }
    if (file.previewable && source && previewKind === 'html-app') {
      documentView.classList.add('is-interactive')
      const stage = element('div', 'right-workspace-document-app-stage')
      const state = element('div', 'right-workspace-document-app-status', 'Sandbox preview: scripts can run; network, forms, and host file access are disabled.')
      state.setAttribute('aria-live', 'polite')
      const frame = element('iframe', 'right-workspace-document-app')
      frame.title = `${file.name || 'HTML'} sandbox preview`
      frame.referrerPolicy = 'no-referrer'
      frame.setAttribute('sandbox', 'allow-scripts allow-pointer-lock')
      frame.setAttribute('allow', 'fullscreen')
      frame.setAttribute('allowfullscreen', '')
      frame.addEventListener('load', () => {
        state.textContent = 'Preview loaded. Click the content to interact; reload to restore its initial state.'
      })
      frame.addEventListener('error', () => {
        state.textContent = 'Preview failed to load. Reload it or open it with the system browser.'
        state.classList.add('is-error')
      })
      const reload = button('Reload', 'right-workspace-secondary', () => {
        state.textContent = 'Reloading sandbox preview…'
        state.classList.remove('is-error')
        frame.src = source
        frame.focus({ preventScroll: true })
      })
      actions.prepend(reload)
      stage.append(state, frame)
      documentView.append(stage)
      frame.src = source
      return
    }
    if (file.previewable && source && previewKind === 'pdf') {
      const frame = element('iframe', 'right-workspace-document-pdf')
      frame.src = source
      frame.title = `${file.name || 'PDF'} preview`
      frame.referrerPolicy = 'no-referrer'
      documentView.append(frame)
      return
    }
    if (!file.previewable) {
      const reasons = {
        external: 'This file type can be opened by a system app. Installers, scripts, and other active content are only revealed in the folder.',
        unsupported: 'This file type can be opened by a system app. Active content is never executed directly.',
        'too-large': 'The file exceeds the embedded preview limit. Open it with a system app or reveal it in the folder.',
        binary: 'The file contains binary data. Open it with a system app or reveal it in the folder.'
      }
      documentView.append(statusPanel(reasons[file.reason] || 'Unable to preview this file safely. You can open it with a system app or reveal it in the folder.'))
      return
    }
    const pre = element('pre', 'right-workspace-document-text')
    pre.textContent = file.text || ''
    pre.tabIndex = 0
    documentView.append(pre)
  }

  async function openDocument(path) {
    browserRestorePending = false
    documentView.replaceChildren(statusPanel('Opening document…'))
    controller.push('document')
    syncChrome()
    try {
      const result = await resource('filePreview', { path })
      renderDocument(result.file || {}, path)
    } catch (error) {
      documentView.replaceChildren(statusPanel(error.message || String(error), true))
    }
  }

  async function openLocalDocument(target) {
    browserRestorePending = false
    documentView.replaceChildren(statusPanel('Reading local document securely…'))
    controller.push('document')
    controller.open()
    host.classList.remove('hidden')
    syncChrome()
    try {
      const result = await factory.loadDocumentPreview(target, {
        workspacePreview: path => resource('filePreview', { path }),
        localPreview: path => api.previewRightWorkspaceLocal(path)
      })
      renderDocument(result.file || {}, target)
    } catch (error) { documentView.replaceChildren(statusPanel(error.message || String(error), true)) }
  }

  function scheduleDraft(mode, prompt, value) {
    if (mode === 'after') return `Please create a scheduled task in the current session: ${JSON.stringify(prompt)}. Remind me in ${value} seconds. Tell me the task ID after creating it.`
    if (mode === 'every') return `Please create a recurring scheduled task in the current session: ${JSON.stringify(prompt)}. Remind me every ${value} seconds. Tell me the task ID after creating it.`
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    return `Please create a scheduled task in the current session: ${JSON.stringify(prompt)}. Remind me once at local time ${value} (time zone: ${zone}). Tell me the task ID after creating it.`
  }

  function sendDraft(text, messageNode) {
    const sessionId = activeSessionId()
    if (!sessionId || !text) {
    messageNode.textContent = 'The current session composer is unavailable.'
      messageNode.classList.add('is-error')
      return false
    }
    runtimeView.send('right-workspace:command', { type: 'set-draft', sessionId, text })
    messageNode.textContent = 'The request has been added to the input box. Review it and send it manually.'
    messageNode.classList.remove('is-error')
    runtimeView.focus()
    return true
  }

  function renderSchedules(opts = {}) {
    if (opts.preserve) captureDataScroll('schedules')
    schedulesView.replaceChildren()
    schedulesView.append(dataHeader('rightWorkspaceSchedulesSearch', 'Scheduled', 'Session-level reminders run only while this session is active. Every change is first placed in the input box for review.', schedulesQuery, value => {
      schedulesQuery = value
      renderSchedules({ preserve: true })
      document.querySelector('#rightWorkspaceSchedulesSearch')?.focus({ preventScroll: true })
    }, () => loadSchedules({ preserve: true })))

    const form = element('form', 'right-workspace-schedule-form')
    const prompt = element('input')
    prompt.type = 'text'
    prompt.maxLength = 4096
    prompt.placeholder = 'Reminder details'
    const mode = element('select')
    for (const [value, label] of [['after', 'Once after a delay'], ['at', 'At a specific time'], ['every', 'At a fixed interval']]) {
      const option = element('option', '', label)
      option.value = value
      mode.append(option)
    }
    const time = element('input')
    time.type = 'number'
    time.min = '1'
    time.step = '1'
    time.placeholder = 'Seconds'
    mode.addEventListener('change', () => {
      time.value = ''
      time.type = mode.value === 'at' ? 'datetime-local' : 'number'
      time.min = mode.value === 'every' ? '300' : '1'
      time.placeholder = mode.value === 'at' ? '' : mode.value === 'every' ? 'At least 300 seconds' : 'Seconds'
    })
    const note = element('p', 'right-workspace-inline-status')
    const submit = button('Add to input', 'right-workspace-primary')
    submit.type = 'submit'
    form.append(prompt, mode, time, submit)
    form.addEventListener('submit', event => {
      event.preventDefault()
      const seconds = Number(time.value)
      const valid = prompt.value.trim() && (mode.value === 'at' ? time.value : Number.isSafeInteger(seconds) && seconds > 0 && (mode.value !== 'every' || seconds >= 300))
      if (!valid) {
        note.textContent = 'Enter reminder details and a valid time. Repeating reminders must be at least 300 seconds apart.'
        note.classList.add('is-error')
        return
      }
      sendDraft(scheduleDraft(mode.value, prompt.value.trim(), time.value), note)
    })
    schedulesView.append(form, note)

    const suggestions = element('div', 'right-workspace-suggestions')
    suggestions.append(element('span', '', 'Suggestions'))
    for (const item of [
      ['Daily brief', 'Remind me every morning to organize today’s priorities'],
      ['Weekly review', 'Remind me each week to review this week’s progress'],
      ['Build monitor', 'Remind me to check the latest build and deployment status']
    ]) suggestions.append(button(item[0], 'right-workspace-chip', () => { prompt.value = item[1]; prompt.focus() }))
    schedulesView.append(suggestions)

    if (!activeSessionId()) {
      schedulesView.append(statusPanel('The current session has not been identified. Open or resume a session first.'))
      applyDataScroll('schedules', false)
      return
    }
    if (!schedulesSnapshot) {
      schedulesView.append(statusPanel('Loading scheduled tasks…'))
      applyDataScroll('schedules', false)
      return
    }
    if (schedulesSnapshot.error) {
      schedulesView.append(statusPanel(schedulesSnapshot.error, true))
      applyDataScroll('schedules', false)
      return
    }
    const needle = schedulesQuery.trim().toLocaleLowerCase()
    const rows = (schedulesSnapshot.schedules || []).filter(item => !needle || `${item.prompt} ${item.id} ${item.kind}`.toLocaleLowerCase().includes(needle))
    const hasScheduleList = rows.length > 0
    if (!hasScheduleList) {
      schedulesView.append(statusPanel(needle ? 'No matching tasks.' : 'There are no scheduled tasks in the current session.'))
    } else {
      const list = element('div', 'right-workspace-list')
      for (const item of rows) {
        const row = element('article', 'right-workspace-row')
        const copy = element('div', 'right-workspace-row-copy')
        copy.append(element('strong', '', item.prompt), element('span', 'right-workspace-row-meta', `${item.state === 'overdue' ? 'Overdue' : 'Pending'} · ${formatDate(item.scheduledAt)} · ${item.id}`))
        const stop = button('Prepare to disable', 'right-workspace-secondary', () => sendDraft(`Please delete the scheduled task with ID ${JSON.stringify(item.id)} from the current session and tell me the result.`, note))
        row.append(copy, stop)
        list.append(row)
      }
      schedulesView.append(list)
    }
    const recent = (schedulesSnapshot.history || []).filter(item => !needle || `${item.prompt || ''} ${item.id} ${item.operation}`.toLocaleLowerCase().includes(needle)).slice(0, 5)
    if (recent.length) {
      schedulesView.append(element('h3', 'right-workspace-subheading', 'Recent activity'))
      const history = element('div', 'right-workspace-list')
      const labels = { created: 'Created', deleted: 'Disabled', dispatched: 'Triggered' }
      for (const item of recent) {
        const row = element('article', 'right-workspace-row')
        const copy = element('div', 'right-workspace-row-copy')
        copy.append(element('strong', '', item.prompt || item.id), element('span', 'right-workspace-row-meta', `${labels[item.operation] || item.operation} · ${item.occurredAt ? formatDate(item.occurredAt) : item.id}`))
        row.append(copy)
        history.append(row)
      }
      schedulesView.append(history)
    }
    // Clamp only after the optional history has joined the DOM; otherwise a
    // reader positioned in that section would be restored too high.
    applyDataScroll('schedules', hasScheduleList)
  }

  function scheduleValidatorsEnabled() {
    return window.__DSH_DESKTOP_SCHEDULES_VALIDATORS__ !== false
  }

  function validScheduleValidator(value) {
    return Boolean(value) && typeof value.etag === 'string' && value.etag.length <= 256 &&
      Number.isSafeInteger(value.cursor) && value.cursor >= -1 && typeof value.generation === 'string' &&
      value.generation.length > 0 && value.generation.length <= 128
  }

  function scheduleValidatorFrom(result, sessionId) {
    if (!scheduleValidatorsEnabled() || result?.body?.projection?.cacheable === false) return null
    const candidate = { sessionId, etag: result?.etag, cursor: result?.cursor, generation: result?.generation }
    return validScheduleValidator(candidate) ? candidate : null
  }

  function invalidScheduleDelta(result, previous) {
    const projection = result?.body?.projection
    if (!projection || projection.mode !== 'delta') return false
    return !validScheduleValidator(previous) || projection.generation !== previous.generation ||
      projection.since !== previous.cursor || !Number.isSafeInteger(projection.cursor) || projection.cursor < previous.cursor
  }

  function invalidScheduleResponse(result, sessionId) {
    const body = result?.body && typeof result.body === 'object' ? result.body : result
    if (!body || typeof body !== 'object' || (body.sessionId !== undefined && body.sessionId !== sessionId)) return true
    const projection = body.projection
    return Boolean(projection && result?.cursor !== undefined &&
      (projection.cursor !== result.cursor || projection.generation !== result.generation))
  }

  async function scheduleResource(sessionId, previous) {
    const conditional = scheduleValidatorsEnabled() && validScheduleValidator(previous) && previous.sessionId === sessionId
    const payload = conditional
      ? { etag: previous.etag, since: previous.cursor, generation: previous.generation }
      : { validator: false }
    let result = await resource('schedules', payload)
    const invalid304 = result?.notModified && (!conditional || !validScheduleValidator({ etag: result.etag, cursor: result.cursor, generation: result.generation }) || result.generation !== previous.generation || result.cursor < previous.cursor)
    if (invalid304 || invalidScheduleDelta(result, conditional ? previous : null) || (!result?.notModified && invalidScheduleResponse(result, sessionId))) {
      result = await resource('schedules', { validator: false })
      if (result?.notModified || invalidScheduleDelta(result, null) || invalidScheduleResponse(result, sessionId)) throw new Error('Schedule full fallback was not authoritative')
    }
    return result
  }

  async function loadSchedules(opts = {}) {
    const sessionId = activeSessionId()
    const revision = ++schedulesRequestRevision
    const preserve = Boolean(opts.preserve || schedulesSnapshot)
    if (!preserve) {
      schedulesSnapshot = null
      renderSchedules()
    }
    try {
      const result = await scheduleResource(sessionId, schedulesValidator)
      if (revision !== schedulesRequestRevision || sessionId !== activeSessionId()) return
      if (result?.notModified) {
        schedulesValidator = scheduleValidatorFrom(result, sessionId) || schedulesValidator
        return
      }
      schedulesSnapshot = result?.body && typeof result.body === 'object' ? result.body : result
      schedulesValidator = scheduleValidatorFrom(result, sessionId)
    } catch (error) {
      if (revision !== schedulesRequestRevision || sessionId !== activeSessionId()) return
      schedulesValidator = null
      schedulesSnapshot = { error: error.message || String(error), schedules: [] }
    }
    renderSchedules(preserve ? { preserve: true } : {})
  }

  let chromeState = null
  function syncChrome() {
    const active = controller.getActiveModeId()
    const open = controller.isOpen()
    const browser = active === 'browser'
    const dockWidth = active === 'home' ? 320 : controller.getWidth()
    const browserContentVisible = open && browser
    const previous = chromeState
    chromeState = { active, open, dockWidth, browserContentVisible }
    if (!previous || previous.dockWidth !== dockWidth) {
      document.documentElement.style.setProperty('--dsh-right-workspace-dock-width', `${dockWidth}px`)
    }
    if (!previous || previous.active !== active) {
      host.classList.toggle('is-home', active === 'home')
      for (const node of browserOnly) node.classList.toggle('hidden', !browser)
      for (const node of modeButtons) node.setAttribute('aria-pressed', String(node.dataset.rightWorkspaceMode === active))
    }
    if (!previous || previous.open !== open) {
      document.body.classList.toggle('dsh-right-workspace-docked', open)
      quickButton?.setAttribute('aria-expanded', String(open))
      document.body.classList.toggle('browser-sidebar-open', open)
    }
    if (!previous || previous.browserContentVisible !== browserContentVisible) setBrowserContentVisible(browserContentVisible)
  }

  async function openMode(id, options = {}) {
    if (!controller.hasMode(id)) return false
    browserRestorePending = false
    if (options.push) controller.push(id)
    else controller.replace(id)
    controller.open()
    host.classList.remove('hidden')
    if (id === 'browser') {
      // During renderer hydration Electron already owns the visible browser;
      // avoid echoing the same visibility command back into the state stream.
      if (options.nativeAlreadyVisible !== true) await api.setBrowserVisible(true).catch(() => null)
    } else {
      // A non-browser pane is an explicit user intent. Keep the native state
      // aligned so later title/loading events cannot carry stale visible=true.
      await api.setBrowserVisible(false).catch(() => null)
    }
    if (id === 'devices') deviceWorkspace?.activate()
    else deviceWorkspace?.deactivate()
    syncChrome()
    if (id === 'files') loadFiles()
    if (id === 'schedules') loadSchedules()
    if (id === 'browser') {
      const address = document.querySelector('#browserAddress')
      address?.focus()
      address?.select()
    }
    return true
  }

  function setBrowserIntentBridgeState(state) {
    runtimeView.dataset.browserIntentBridge = state
    if (quickButton) {
      quickButton.dataset.browserIntentBridge = state
      quickButton.title = state === 'unavailable'
        ? 'Automatic opening is not ready yet. You can still click to open the right workspace'
        : quickButtonDefaultTitle
    }
  }

  function expectBrowserIntentBridge() {
    if (browserIntentReadyTimer) clearTimeout(browserIntentReadyTimer)
    setBrowserIntentBridgeState('pending')
    browserIntentReadyTimer = setTimeout(() => {
      browserIntentReadyTimer = 0
      if (runtimeView.dataset.browserIntentBridge === 'ready') return
      setBrowserIntentBridgeState('unavailable')
      console.warn('browser intent bridge unavailable; right workspace button remains available')
    }, 12_000)
  }

  function markBrowserIntentBridgeReady() {
    if (browserIntentReadyTimer) clearTimeout(browserIntentReadyTimer)
    browserIntentReadyTimer = 0
    setBrowserIntentBridgeState('ready')
  }

  function handleBrowserOpenIntent(value) {
    const intent = factory.normalizeBrowserOpenIntent(value)
    if (!intent) return false
    if (intent.action === 'bridge-ready') {
      markBrowserIntentBridgeReady()
      return true
    }
    browserIntentLane = browserIntentLane.catch(() => {}).then(async () => {
      if (intent.action === 'show-browser') {
        await openMode('browser')
        window.harnessDesktopBrowserSidebar?.setStatus?.('The right-side browser was opened at your explicit request.')
        return
      }
      const result = await api.getBrowserState().catch(() => null)
      const snapshot = result?.state || result || {}
      const action = factory.browserIntentTabAction({ currentUrl: snapshot.url, targetUrl: intent.url })
      if (action === 'navigate-current') await api.navigateBrowser(intent.url)
      else if (action === 'open-new-tab') await api.newBrowserTab(intent.url)
      window.harnessDesktopBrowserSidebar?.setStatus?.('The specified URL was opened in the background browser. Open the right workspace manually when you want to preview it.')
    }).catch(error => {
      console.warn('browser auto-open intent failed', error)
      window.harnessDesktopBrowserSidebar?.setStatus?.(error?.message || String(error), { error: true })
    })
    return true
  }

  async function openHome() {
    const opened = await openMode('home')
    if (opened) homeView.querySelector('[data-right-workspace-home-action]')?.focus()
    return opened
  }

  function onHomeShortcut(event) {
    if (event.defaultPrevented || event.repeat || event.altKey || !(event.ctrlKey || event.metaKey)) return
    if (!controller.isOpen() || controller.getActiveModeId() !== 'home') return
    const key = String(event.key || '').toLowerCase()
    const mode = !event.shiftKey && key === 'p'
      ? 'files'
      : !event.shiftKey && key === 't'
        ? 'browser'
        : event.shiftKey && key === 'a'
          ? 'schedules'
          : event.shiftKey && key === 'd'
            ? 'devices'
            : ''
    if (!mode) return
    event.preventDefault()
    openMode(mode, { push: true })
  }

  async function closeWorkspace(reason = 'api') {
    browserRestorePending = false
    controller.setOpen(false, reason)
    deviceWorkspace?.deactivate()
    syncChrome()
    await api.setBrowserVisible(false).catch(() => null)
    host.classList.add('hidden')
  }

  function setContext(value) {
    const sessionId = typeof value?.sessionId === 'string' && value.sessionId.length <= 256 && value.sessionId.trim() === value.sessionId ? value.sessionId : ''
    if (sessionId === context.sessionId) return
    context = { sessionId }
    filesSnapshot = null
    schedulesSnapshot = null
    schedulesValidator = null
    schedulesRequestRevision += 1
    if (!controller.isOpen()) return
    if (controller.getActiveModeId() === 'files') loadFiles()
    if (controller.getActiveModeId() === 'schedules') loadSchedules()
  }

  modeButtons.forEach(node => node.addEventListener('click', () => openMode(node.dataset.rightWorkspaceMode)))
  window.addEventListener('keydown', onHomeShortcut)
  controller.on('modechange', () => {
    syncChrome()
    const activeMode = controller.getActiveModeId()
    if (activeMode !== 'browser') api.setBrowserVisible(false).catch(() => {})
    if (activeMode === 'devices') deviceWorkspace?.activate()
    else deviceWorkspace?.deactivate()
  })
  controller.on('push', syncChrome)
  controller.on('replace', syncChrome)
  controller.on('close', () => {
    browserRestorePending = false
    deviceWorkspace?.deactivate()
    syncChrome()
    setBrowserContentVisible(false)
    api.setBrowserVisible(false).catch(() => {})
    host.classList.add('hidden')
  })
  controller.on('resize', ({ width }) => {
    document.documentElement.style.setProperty('--browser-panel-width', `${width}px`)
    syncChrome()
  })

  setBrowserIntentBridgeState('pending')
  runtimeView.addEventListener('did-start-loading', expectBrowserIntentBridge)
  runtimeView.addEventListener('ipc-message', event => {
    if (event.channel === 'right-workspace:context') setContext(event.args?.[0])
    else if (event.channel === 'right-workspace:intent') handleBrowserOpenIntent(event.args?.[0])
  })
  api.onPreviewRightWorkspaceLocal?.(target => openLocalDocument(target))

  window.harnessDesktopRightWorkspace = Object.freeze({
    controller,
    openHome,
    openMode,
    openLocalDocument,
    handleBrowserOpenIntent,
    close: closeWorkspace,
    setContext,
    getContext: () => ({ ...context }),
    syncBrowserState(next) {
      const action = factory.browserStateModeAction({
        restorePending: browserRestorePending,
        nativeVisible: next?.visible === true,
        workspaceOpen: controller.isOpen(),
        activeModeId: controller.getActiveModeId()
      })
      browserRestorePending = false
      if (action === 'restore-browser') openMode('browser', { nativeAlreadyVisible: true })
      syncChrome()
    }
  })
  renderFiles()
  renderSchedules()
  syncChrome()
})()
