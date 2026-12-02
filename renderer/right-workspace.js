/*!
 * right-workspace.js — Unified controller skeleton for the desktop-owned right workspace.
 *
 * Framework-free and testable: core logic (panel stack, width limits, serialization) is decoupled from the DOM,
 * can be loaded directly by Node for pure logic tests (module.exports), or in a browser
 * through window.HarnessRightWorkspace.create(options).
 *
 * Does not control Electron, networking, or files: this file does not reference preload desktopHarness,
 * perform IPC, fetch, or disk I/O. Persistence is provided only through an optional
 * Web Storage adapter (disabled by default), enabled by the integration layer.
 *
 * Integration (without cloning content):
 *  - host: an existing container element (or CSS selector). If the host already contains
 *    a dsh-right-workspace skeleton, the title/back/close/handle/slot elements are reused;
 *    otherwise a skeleton is created and appended to options.container ?? document.body.
 *  - slot: the container for the current mode view. Each registered view is an existing DOM
 *    node moved into the slot with append (the same node object is moved, never cloned).
 *  - existing shortcut button: pass it through options.toggleEl. The controller synchronizes
 *    aria-expanded / aria-controls and wires its click to toggle().
 *
 * Keyboard shortcuts:
 *  - Escape: closes the workspace when open (does not override overlays in app.js).
 *  - Ctrl/Cmd+Shift+]: toggles open/closed. No conflicts exist in the current renderer by default;
 *    if another integration uses it, set options.bindShortcut = false
 *    and call controller.handleShortcut(event) manually to expose only the key handler.
 *
 * Breakpoints (consistent with right-workspace.css):
 *  - Default (>900px): compact home or user-resizable tool overlay; does not shrink the official workbench.
 *  - ≤900px: individual tools use a nearly full-width overlay (calc(100vw - 48px)); is-overlay = true.
 *  - ≤620px: full-width overlay (100vw).
 */
(() => {
  'use strict'

  const VERSION = '1.0.0'
  const WIDTH_VAR = '--dsh-right-workspace-width'

  const DEFAULTS = Object.freeze({
    minWidth: 320,
    maxWidth: 1200,
    defaultWidth: 640,
    ariaLabel: 'Right workspace',
    mount: true,
    bindShortcut: true,
    closeOnEscape: true,
    storageKey: null, // Set to a string to enable automatic Web Storage persistence
    overlayQuery: '(max-width: 900px)'
  })

  /* ------------------------------------------------------------------ *
   * Pure core: no window/document dependency; can be tested directly in Node               *
   * ------------------------------------------------------------------ */
  function createCore(initial = {}) {
    let panes = new Map() // id -> pane spec
    let stack = []
    let activeId = null
    let open = Boolean(initial.open)
    const minWidth = Number.isFinite(Number(initial.minWidth)) ? Number(initial.minWidth) : DEFAULTS.minWidth
    const maxWidth = Math.max(minWidth, Number.isFinite(Number(initial.maxWidth)) ? Number(initial.maxWidth) : DEFAULTS.maxWidth)
    const defaultWidth = Number.isFinite(Number(initial.defaultWidth)) ? Number(initial.defaultWidth) : DEFAULTS.defaultWidth
    let width = normalizeWidth(initial.width ?? defaultWidth)

    function normalizeWidth(value) {
      const parsed = Number(value)
      if (!Number.isFinite(parsed)) return Math.max(minWidth, Math.min(maxWidth, defaultWidth))
      return Math.max(minWidth, Math.min(maxWidth, Math.round(parsed)))
    }

    function emit() {}

    return {
      /* --- Mode registration --- */
      register(spec) {
        if (!spec || typeof spec.id !== 'string' || !spec.id) {
          throw new TypeError('right-workspace: register requires { id }')
        }
        const pane = { ...spec }
        panes.set(pane.id, pane)
        return pane.id
      },
      unregister(id) {
        const gone = panes.delete(id)
        if (stack[stack.length - 1] === id) stack.pop()
        if (activeId === id) activeId = stack[stack.length - 1] || null
        return gone
      },
      has(id) {
        return panes.has(id)
      },
      get(id) {
        return panes.get(id) || null
      },
      ids() {
        return [...panes.keys()]
      },

      /* --- Open / close --- */
      isOpen() {
        return open
      },
      setOpen(next) {
        open = Boolean(next)
        return open
      },

      /* --- Panel stack --- */
      get activeId() {
        return activeId
      },
      get stack() {
        return [...stack]
      },
      canGoBack() {
        return stack.length > 1
      },
      push(id) {
        if (!panes.has(id)) return false
        stack.push(id)
        activeId = id
        open = true
        return true
      },
      replace(id) {
        if (!panes.has(id)) return false
        if (stack.length === 0) stack.push(id)
        else stack[stack.length - 1] = id
        activeId = id
        open = true
        return true
      },
      back() {
        if (stack.length > 1) {
          stack.pop()
          activeId = stack[stack.length - 1] || null
          return { closed: false, id: activeId }
        }
        if (stack.length === 1) {
          stack.pop()
          activeId = null
          open = false
          return { closed: true, id: null }
        }
        return { closed: false, id: null }
      },

      /* --- Width --- */
      width() {
        return width
      },
      setWidth(value) {
        width = normalizeWidth(value)
        return width
      },

      /* --- Serialization / restore --- */
      serialize() {
        return {
          version: 1,
          open,
          activeId,
          stack: [...stack],
          width
        }
      },
      restore(state) {
        if (!state || typeof state !== 'object' || state.version !== 1) return false
        const ids = state.stack || []
        const valid = ids.filter(id => panes.has(id))
        if (!valid.length && state.activeId && !panes.has(state.activeId)) return false
        stack = valid.slice(0, 128)
        activeId = panes.has(state.activeId) ? state.activeId : stack[stack.length - 1] || null
        if (activeId && !stack.includes(activeId)) stack.push(activeId)
        width = normalizeWidth(state.width)
        open = state.open === true && Boolean(activeId)
        return true
      },

      emit
    }
  }

  // Native browser events (loading/title/history) carry a visibility snapshot,
  // but they are not navigation intents. The sole exception is the first
  // renderer hydration: if Electron already has the browser sidebar open, the
  // renderer may restore that browser surface. Once the user has selected or
  // closed any workspace mode, restorePending is false and background browser
  // events must never steal the active pane.
  function browserStateModeAction({ restorePending, nativeVisible, workspaceOpen, activeModeId } = {}) {
    const canRestore = restorePending === true
      && nativeVisible === true
      && workspaceOpen !== true
      && (activeModeId == null || activeModeId === 'browser')
    return canRestore ? 'restore-browser' : 'sync-only'
  }

  function isExplicitLocalTarget(value) {
    const target = String(value || '').trim()
    if (!target || target.length > 4096 || /[\u0000\r\n]/u.test(target)) return false
    if (/^file:\/\//iu.test(target)) {
      try {
        const url = new URL(target)
        return !url.hostname || url.hostname.toLowerCase() === 'localhost'
      } catch { return false }
    }
    if (/^[a-z]:[\\/]/iu.test(target)) return true
    if (/^\\\\/u.test(target)) return false
    if (!/^\/(?!\/)/u.test(target)) return false
    // A root-relative runtime URL is not a local POSIX file. This second gate
    // prevents alternate callers from sending chat/API links to fs.realpath.
    return !/[?#]/u.test(target) && !/^\/api(?:\/|$)/iu.test(target)
  }

  async function loadDocumentPreview(target, { workspacePreview, localPreview } = {}) {
    if (typeof workspacePreview !== 'function' || typeof localPreview !== 'function') throw new TypeError('document preview adapters are required')
    try {
      return await workspacePreview(target)
    } catch (workspaceError) {
      if (!isExplicitLocalTarget(target)) throw workspaceError
      return { file: await localPreview(target) }
    }
  }

  function normalizeBrowserOpenIntent(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null
    const exactKeys = expected => {
      const keys = Object.keys(value).sort()
      const wanted = [...expected].sort()
      return keys.length === wanted.length && keys.every((key, index) => key === wanted[index])
    }
    const action = typeof value.action === 'string' ? value.action : ''
    if (action === 'bridge-ready') return exactKeys(['action', 'version']) && value.version === 1 ? Object.freeze({ action, version: 1 }) : null
    if (action === 'show-browser') return exactKeys(['action']) ? Object.freeze({ action }) : null
    if (action !== 'open-browser-url' || !exactKeys(['action', 'url']) || typeof value.url !== 'string' || !value.url || value.url.length > 2048 || value.url.trim() !== value.url) return null
    let parsed
    try { parsed = new URL(value.url) } catch { return null }
    if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || parsed.username || parsed.password) return null
    const url = parsed.toString()
    return url.length <= 2048 ? Object.freeze({ action, url }) : null
  }

  function browserIntentTabAction({ currentUrl, targetUrl } = {}) {
    const current = typeof currentUrl === 'string' ? currentUrl.trim() : ''
    const target = typeof targetUrl === 'string' ? targetUrl.trim() : ''
    if (!target) return 'show-only'
    if (current === target) return 'keep-current'
    if (!current || current === 'about:blank') return 'navigate-current'
    return 'open-new-tab'
  }

  /* ------------------------------------------------------------------ *
   * DOM integration layer: attach to the live page                               *
   * ------------------------------------------------------------------ */
  function resolveRef(value) {
    if (typeof value === 'string') return document.querySelector(value)
    if (value && typeof value === 'object' && value.nodeType === 1) return value
    return null
  }

  function createWorkspace(options = {}) {
    if (typeof document === 'undefined') {
      throw new Error('right-workspace: document is required to create a DOM controller (use createCore for pure logic tests)')
    }
    const opts = { ...DEFAULTS, ...options }

    const host = resolveRef(options.host) || document.createElement('aside')
    const hasSkeleton = host.querySelector(':scope > .dsh-right-workspace__header, :scope > .dsh-right-workspace__slot')

    /* --- Element references: reuse existing DOM first, create only when needed --- */
    const build = (className, tag = 'div') => {
      const el = document.createElement(tag)
      el.className = className
      return el
    }
    let handle = resolveRef(options.handleEl)
    let header = resolveRef(options.headerEl)
    let title = resolveRef(options.titleEl)
    let back = resolveRef(options.backEl)
    let closeBtn = resolveRef(options.closeEl)
    let slot = resolveRef(options.slotEl)
    let toggleBtn = resolveRef(options.toggleEl)

    if (!hasSkeleton) {
      host.classList.add('dsh-right-workspace')
      if (!handle) {
        handle = build('dsh-right-workspace__handle', 'div')
        handle.setAttribute('role', 'separator')
        handle.setAttribute('aria-orientation', 'vertical')
        handle.setAttribute('tabindex', '0')
        host.append(handle)
      }
      header = header || build('dsh-right-workspace__header', 'header')
      title = title || build('dsh-right-workspace__title', 'strong')
      back = back || build('dsh-right-workspace__back', 'button')
      back.type = 'button'
      closeBtn = closeBtn || build('dsh-right-workspace__close', 'button')
      closeBtn.type = 'button'
      header.append(back, title, closeBtn)
      host.append(header)
      slot = slot || build('dsh-right-workspace__slot')
      host.append(slot)
    }
    if (!host.getAttribute('role')) host.setAttribute('role', 'complementary')
    if (!host.getAttribute('aria-label')) host.setAttribute('aria-label', opts.ariaLabel)
    if (!slot) slot = host.querySelector(':scope > .dsh-right-workspace__slot') || build('dsh-right-workspace__slot')
    if (!header) header = host.querySelector(':scope > .dsh-right-workspace__header')
    if (!title) title = header?.querySelector(':scope > .dsh-right-workspace__title')
    if (!back) back = header?.querySelector(':scope > .dsh-right-workspace__back')
    if (!closeBtn) closeBtn = header?.querySelector(':scope > .dsh-right-workspace__close')

    if (handle) {
      handle.setAttribute('aria-label', 'Drag to resize the right workspace')
      handle.setAttribute('role', 'separator')
      handle.setAttribute('aria-orientation', 'vertical')
    }

    const core = createCore({ open: false, width: opts.defaultWidth, defaultWidth: opts.defaultWidth, minWidth: opts.minWidth, maxWidth: opts.maxWidth })

    /* --- Extra-narrow / overlay state --- */
    let overlayQuery = null
    let overlay = false
    if (typeof window.matchMedia === 'function' && opts.overlayQuery) {
      try {
        overlayQuery = window.matchMedia(opts.overlayQuery)
        overlay = overlayQuery.matches
      } catch {
        overlayQuery = null
      }
    }
    function syncOverlay(next) {
      overlay = Boolean(next)
      host.classList.toggle('is-overlay', overlay)
      document.body.classList.toggle('dsh-right-workspace-overlay', overlay)
    }
    syncOverlay(overlay)

    /* --- Event dispatch (simple publish/subscribe) --- */
    const listeners = new Map()
    function on(type, fn) {
      if (typeof fn !== 'function') throw new TypeError('on(event, fn) requires a function')
      if (!listeners.has(type)) listeners.set(type, new Set())
      listeners.get(type).add(fn)
      return () => listeners.get(type)?.delete(fn)
    }
    function emit(type, payload) {
      for (const fn of listeners.get(type) || []) {
        try { fn(payload ?? {}) } catch { /* An error in one listener must not block other listeners */ }
      }
      core.emit(type, payload)
    }

    /* --- Render --- */
    function paneTitle(pane) {
      if (!pane) return ''
      if (typeof pane.title === 'function') {
        const computed = pane.title(controller)
        return computed == null ? '' : String(computed)
      }
      return pane.title ?? ''
    }
    let titleOverride = null
    function renderTitle() {
      if (!title) return
      title.textContent = titleOverride ?? paneTitle(core.get(core.activeId))
      title.setAttribute('aria-live', 'polite')
    }
    function renderPane() {
      const pane = core.get(core.activeId)
      if (!slot) return
      const current = slot.firstElementChild
      if (current && (!pane || pane.view !== current)) current.remove()
      if (pane && pane.view instanceof Node) {
        if (pane.view.parentElement !== slot) slot.append(pane.view) // Move, do not clone
      }
    }
    function renderChrome() {
      const isOpen = core.isOpen()
      const canBack = core.canGoBack()
      host.classList.toggle('is-open', isOpen)
      host.setAttribute('aria-hidden', String(!isOpen))
      back?.classList.toggle('is-visible', canBack)
      if (back) {
        back.disabled = !canBack
        back.setAttribute('aria-label', canBack ? 'Back to previous panel' : 'No previous panel')
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(isOpen))
        if (!toggleBtn.getAttribute('aria-controls')) toggleBtn.setAttribute('aria-controls', host.id || '')
      }
      document.body.classList.toggle('dsh-right-workspace-open', isOpen)
      applyWidth()
      renderTitle()
      renderPane()
    }

    function applyWidth() {
      const px = `${core.width()}px`
      document.documentElement.style.setProperty(WIDTH_VAR, px)
      if (handle) {
        handle.setAttribute('aria-valuenow', String(core.width()))
        handle.setAttribute('aria-valuemin', String(opts.minWidth))
        handle.setAttribute('aria-valuemax', String(opts.maxWidth))
      }
    }

    /* --- Lifecycle --- */
    function open() { return controller.setOpen(true) }
    function close() { return controller.setOpen(false) }
    function toggle() { return controller.setOpen(!core.isOpen()) }

    function setOpen(next, reason = 'api') {
      const wasOpen = core.isOpen()
      if (!next) {
        core.setOpen(false)
      } else if (!core.activeId && core.ids().length) {
        core.push(core.ids()[0]) // Open the first registered mode if none is active
      } else {
        core.setOpen(true)
      }
      const isOpen = core.isOpen()
      if (isOpen === wasOpen) return isOpen
      renderChrome()
      emit(isOpen ? 'open' : 'close', { reason })
      emit('statechange', core.serialize())
      if (opts.storageKey) persist()
      return isOpen
    }

    /* --- Optional persistence through Web Storage adapter (disabled by default) --- */
    function storage() {
      if (!opts.storageKey) return null
      try {
        const store = opts.storage ?? globalThis.localStorage
        return store && typeof store.getItem === 'function' && typeof store.setItem === 'function' ? store : null
      } catch {
        return null
      }
    }
    function persist() {
      const store = storage()
      if (!store) return false
      try {
        store.setItem(opts.storageKey, JSON.stringify(serialize()))
        return true
      } catch {
        return false
      }
    }
    function loadSavedState() {
      const store = storage()
      if (!store) return false
      try {
        const raw = store.getItem(opts.storageKey)
        if (!raw) return false
        return restore(JSON.parse(raw))
      } catch {
        return false
      }
    }

    /* --- Public controller API --- */
    const controller = {
      version: VERSION,
      host,

      /* Open / close */
      open, close, toggle, isOpen: () => core.isOpen(), setOpen,

      /* Mode registration (browser / files / document / terminal, etc.) */
      registerMode: (spec) => core.register(spec),
      registerPane: (spec) => core.register(spec), // Alias
      unregisterMode: (id) => core.unregister(id),
      hasMode: (id) => core.has(id),
      getMode: (id) => core.get(id),
      getModes: () => [...core.ids()].map(id => core.get(id)).filter(Boolean),

      /* Panel stack */
      getActiveModeId: () => core.activeId,
      getActiveMode: () => core.get(core.activeId),
      getStack: () => core.stack,
      canGoBack: () => core.canGoBack(),
      push: (id) => { if (!core.push(id)) return false; renderChrome(); emit('push', { id }); emit('statechange', core.serialize()); return true },
      replace: (id) => { if (!core.replace(id)) return false; renderChrome(); emit('replace', { id }); emit('statechange', core.serialize()); return true },
      back: () => {
        const result = core.back()
        renderChrome()
        emit(result.closed ? 'close' : 'modechange', { id: result.id, closed: result.closed })
        emit('statechange', core.serialize())
        return result
      },

      /* Title */
      setTitle: (text) => { titleOverride = text == null ? null : String(text); renderTitle(); emit('titlechange', { title: titleOverride }); return controller },
      getTitle: () => titleOverride ?? paneTitle(core.get(core.activeId)),
      resetTitle: () => { titleOverride = null; renderTitle(); emit('titlechange', { title: controller.getTitle() }); return controller },
      refreshTitle: () => { renderTitle(); emit('titlechange', { title: controller.getTitle() }); return controller },

      /* Width */
      getWidth: () => core.width(),
      setWidth: (value) => {
        const previous = core.width()
        const width = core.setWidth(value)
        if (width === previous) return width
        applyWidth()
        emit('resize', { width })
        emit('statechange', core.serialize())
        return width
      },
      resetWidth: () => controller.setWidth(opts.defaultWidth),

      /* Narrow-screen overlay state */
      isOverlay: () => overlay,
      getOverlayQuery: () => opts.overlayQuery,

      /* Keyboard: external forwarding / handler-only exposure */
      handleShortcut: (event) => {
        const key = String(event.key || '').toLowerCase()
        const isBracketShortcut = event && (event.ctrlKey || event.metaKey) && event.shiftKey && (key === ']' || key === '}')
        if (!isBracketShortcut) return false
        event.preventDefault()
        toggle()
        return true
      },
      handleKeyDown: (event) => {
        if (!('key' in event)) return false
        if (opts.closeOnEscape && event.key === 'Escape' && core.isOpen()) {
          event.preventDefault()
          setOpen(false, 'escape')
          return true
        }
        if (opts.bindShortcut && controller.handleShortcut(event)) return true
        return false
      },

      /* Serialize / restore / persistence */
      serialize: () => core.serialize(),
      restore: (state) => {
        const ok = core.restore(state)
        if (ok) {
          renderChrome()
          emit('statechange', core.serialize())
          if (opts.storageKey) persist()
        }
        return ok
      },
      saveState: persist,
      loadSavedState,

      /* Events */
      on,

      /* Destroy: remove listeners and detach host */
      destroy() {
        if (dragFrame) cancelAnimationFrame(dragFrame)
        dragFrame = 0
        pendingDragWidth = null
        for (const set of listeners.values()) set.clear()
        listeners.clear()
        window.removeEventListener('keydown', onGlobalKeyDown)
        overlayQuery?.removeEventListener?.('change', onOverlayChange)
        handle?.removeEventListener?.('pointerdown', onHandleDown)
        handle?.removeEventListener?.('keydown', onHandleKey)
        toggleBtn?.removeEventListener?.('click', onToggleClick)
        back?.removeEventListener?.('click', onBackClick)
        closeBtn?.removeEventListener?.('click', onCloseClick)
        host.classList.remove('is-open', 'is-overlay')
        document.body.classList.remove('dsh-right-workspace-open', 'dsh-right-workspace-overlay')
        host.remove()
      }
    }

    /* --- Global keyboard --- */
    function onGlobalKeyDown(event) {
      if (controller.handleKeyDown(event)) return
    }
    /* --- Overlay state listeners --- */
    function onOverlayChange(event) {
      syncOverlay(event.matches)
      emit('overlaychange', { overlay })
    }
    /* --- Width dragging --- */
    let dragging = false
    let pendingDragWidth = null
    let dragFrame = 0
    function flushDragWidth() {
      dragFrame = 0
      if (pendingDragWidth == null) return
      const width = pendingDragWidth
      pendingDragWidth = null
      controller.setWidth(width)
    }
    function onHandleDown(event) {
      dragging = true
      handle?.setPointerCapture?.(event.pointerId)
      event.preventDefault()
    }
    function onHandleMove(event) {
      if (!dragging || !handle) return
      pendingDragWidth = Math.max(opts.minWidth, Math.min(opts.maxWidth, Math.round(window.innerWidth - event.clientX)))
      if (!dragFrame) dragFrame = requestAnimationFrame(flushDragWidth)
    }
    function onHandleUp(event) {
      if (!dragging) return
      dragging = false
      if (dragFrame) cancelAnimationFrame(dragFrame)
      flushDragWidth()
      handle?.releasePointerCapture?.(event.pointerId)
      if (opts.storageKey) persist()
    }
    function onHandleKey(event) {
      if (!(event.key === 'ArrowLeft' || event.key === 'ArrowRight')) return
      event.preventDefault()
      const delta = event.key === 'ArrowLeft' ? 24 : -24
      controller.setWidth(core.width() + delta)
      if (opts.storageKey) persist()
    }
    function onToggleClick(event) {
      event.preventDefault()
      toggle()
    }
    function onBackClick() {
      if (core.canGoBack()) controller.back()
      else if (opts.closeOnEscape) controller.setOpen(false, 'back')
    }
    function onCloseClick(event) {
      event.preventDefault()
      controller.setOpen(false, 'close-button')
    }

    /* --- Bindings --- */
    if (title) title.setAttribute('aria-live', 'polite')
    if (back) {
      back.textContent = '←'
      back.type = 'button'
    }
    if (closeBtn) {
      closeBtn.textContent = '×'
      closeBtn.type = 'button'
      closeBtn.setAttribute('aria-label', 'Close right workspace')
    }
    if (handle) {
      handle.addEventListener('pointerdown', onHandleDown)
      handle.addEventListener('pointermove', onHandleMove)
      handle.addEventListener('pointerup', onHandleUp)
      handle.addEventListener('pointercancel', onHandleUp)
      handle.addEventListener('keydown', onHandleKey)
    }
    back?.addEventListener('click', onBackClick)
    closeBtn?.addEventListener('click', onCloseClick)
    toggleBtn?.addEventListener('click', onToggleClick)
    if (overlayQuery) overlayQuery.addEventListener('change', onOverlayChange)
    if (opts.bindShortcut || opts.closeOnEscape) window.addEventListener('keydown', onGlobalKeyDown)

    if (opts.mount) {
      const container = resolveRef(options.container) || document.body
      if (!host.isConnected) container.append(host)
    }

    /* Initial render; restore saved state when storageKey is configured and a saved value exists */
    const restored = opts.storageKey ? loadSavedState() : false
    if (!restored) {
      renderChrome()
      emit('statechange', core.serialize())
    }

    return Object.freeze(controller)
  }

  /* ------------------------------------------------------------------ *
   * Export                                                                 *
   * ------------------------------------------------------------------ */
  const api = Object.freeze({
    version: VERSION,
    DEFAULTS,
    create: createWorkspace,
    createCore, // Pure logic core, directly available for Node tests
    browserStateModeAction,
    isExplicitLocalTarget,
    loadDocumentPreview,
    normalizeBrowserOpenIntent,
    browserIntentTabAction,
    isShortcutPressed: (event) => {
      const key = String(event?.key || '').toLowerCase()
      return Boolean(event && (event.ctrlKey || event.metaKey) && event.shiftKey && (key === ']' || key === '}'))
    }
  })

  if (typeof window !== 'undefined') {
    window.HarnessRightWorkspace = api
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api
  }
})()
