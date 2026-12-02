/**
 * pr-preview-update-integration.js
 *
 * Zero-input PR preview update UI module (renderer side).
 *
 * Responsibilities:
 *  - This module only displays auto-discovered candidates and asks for user confirmation; it does not verify trust, download, or install;
 *  - No text input is provided: there are no PR number, repository, or URL fields,
 *    no Token/secret entry, and no prompt()/confirm() dependency;
 *  - Candidates are discovered automatically by the trust core and passed into this module through update(state),
 *    with CNB shown as the preferred source and GitHub as fallback;
 *  - PR title and number are shown for transparency; the full commit summary and change description are displayed;
 *  - The only user actions are Update now / Later / Exit preview, with a persistent rollback notice.
 *
 * Candidate object contract (the coordinator maps server output into this shape before passing it here):
 *   candidate = {
 *     pr:        { number: 123, title: 'Fix preview update rollback race', url: '' },
 *     source:    'cnb' | 'github',          // CNB preferred, GitHub fallback
 *     signed:    true,                      // Whether the candidate is signed (false triggers a prominent warning)
 *     commit:    { sha: '<full sha>', subject: '…' },  // Full commit summary
 *     description: 'Full change description (multi-line supported)',
 *     version:   '1.0.31'                   // Target version
 *   }
 *   state = { phase: 'idle'|'checking'|'available'|'none'|'error', candidate?, message? }
 *
 * Integration (called idempotently by the root coordinator in app.js):
 *   harnessPrPreviewUpdateIntegration.init({
 *     rootSelector: '#prPreviewUpdateRoot',        // Optional; defaults to the end of body
 *     onApply:  async candidate => api.prPreviewUpdateApply(candidate),
 *     onLater:  candidate => api.prPreviewUpdateLater(candidate),
 *     onExit:   () => api.prPreviewUpdateExit()
 *   });
 *   Then push state updates: controller.update({ phase: 'checking' })
 *                 controller.update({ phase: 'available', candidate })
 *                 controller.hide() / controller.show()
 */
(function exposePrPreviewUpdateIntegration(root) {
  'use strict'

  const VERSION = '1.0.0'
  const INSTALLED_FLAG = '__HARNESS_DESKTOP_PR_PREVIEW_UPDATE_INSTALLED__'
  const PANEL_ID = 'prPreviewUpdatePanel'
  const ROOT_SELECTOR = '#prPreviewUpdateRoot'
  const ACTION_APPLY = 'apply'
  const ACTION_LATER = 'later'
  const ACTION_EXIT = 'exit'

  const active = { controller: null, exited: false }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    })[character])
  }

  function normalizeCandidate(candidate) {
    if (!candidate || typeof candidate !== 'object') return null
    const pr = candidate.pr && typeof candidate.pr === 'object' ? candidate.pr : {}
    const commit = candidate.commit && typeof candidate.commit === 'object' ? candidate.commit : {}
    const source = candidate.source === 'github' ? 'github' : 'cnb'
    return {
      pr: {
        number: Number.isFinite(Number(pr.number)) ? Number(pr.number) : null,
        title: String(pr.title || '').trim(),
        url: String(pr.url || '').trim()
      },
      source,
      signed: candidate.signed === true,
      commit: {
        sha: String(commit.sha || '').trim(),
        subject: String(commit.subject || '').trim()
      },
      description: String(candidate.description || '').trim(),
      version: String(candidate.version || '').trim()
    }
  }

  const terminalStatuses = new Set(['current', 'installed', 'completed', 'expired', 'invalid', 'unavailable', 'disabled', 'up-to-date', 'active'])

  function normalizeUpdateItem(item, now = Date.now()) {
    if (!item || typeof item !== 'object') return null
    const expiresAt = String(item.expiresAt || '').trim()
    const expires = expiresAt ? Date.parse(expiresAt) : NaN
    const status = Number.isFinite(expires) && expires <= now
      ? 'expired'
      : String(item.status || 'available').trim()
    const pr = item.pr && typeof item.pr === 'object' ? item.pr : null
    return {
      id: String(item.id || '').trim(),
      kind: String(item.kind || 'component').trim(),
      version: String(item.version || '').trim(),
      title: String(item.title || '').trim(),
      summary: String(item.summary || '').trim(),
      details: Array.isArray(item.details) ? item.details.slice(0, 8).map(detail => String(detail || '').trim().slice(0, 600)).filter(Boolean) : [],
      source: String(item.source || '').trim(),
      signed: item.signed === true,
      actionable: item.actionable === true && !terminalStatuses.has(status),
      status,
      pr: pr ? {
        number: Number.isFinite(Number(pr.number)) ? Number(pr.number) : null,
        title: String(pr.title || '').trim()
      } : null,
      expiresAt
    }
  }

  function installActionHref(item, action = 'install') {
    const normalized = normalizeUpdateItem(item)
    const allowedActions = new Set(['check', 'install', 'apply', 'exit', 'settings'])
    if (!normalized || !normalized.id || !allowedActions.has(action)) return ''
    const query = new URLSearchParams({ id: normalized.id, action })
    return `harness-desktop://update-action/?${query.toString()}`
  }

  function element(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  function button(label, className, action, onClick) {
    const node = element('button', className, label)
    node.type = 'button'
    node.dataset.prPreviewAction = action
    if (onClick) node.addEventListener('click', onClick)
    return node
  }

  function createPrPreviewUpdate(options = {}) {
    const callbacks = {
      onApply: typeof options.onApply === 'function' ? options.onApply : null,
      onLater: typeof options.onLater === 'function' ? options.onLater : null,
      onExit: typeof options.onExit === 'function' ? options.onExit : null
    }
    const dismissOnLater = options.dismissOnLater !== false
    const panels = {
      checking: null,
      available: null,
      none: null,
      error: null,
      actions: null,
      note: null
    }
    const buttons = { apply: null, later: null, exit: null }
    const state = {
      phase: 'idle',
      candidate: null,
      message: ''
    }
    let container = null
    let mounted = false

    function sourceLabel(candidate) {
      return candidate && candidate.source === 'github' ? 'GitHub fallback source' : 'CNB preferred source'
    }

    function buildCheckingPane() {
      return element('div', 'pr-preview-update-pane pr-preview-update-checking',
        'Automatically discovering signed preview candidates… (no PR number required)')
    }

    function commitShort(sha, length) {
      const clean = String(sha || '')
      return clean ? clean.slice(0, length || 12) : ''
    }

    function buildAvailablePane(candidate) {
      const pane = element('section', 'pr-preview-update-pane pr-preview-update-candidate')
      pane.setAttribute('aria-label', 'Discovered preview candidates')

      const head = element('div', 'pr-preview-update-candidate-head')
      const sourceBadge = element('span', `pr-preview-update-badge pr-preview-update-badge--source pr-preview-update-badge--source-${candidate.source}`,
        candidate.source === 'github' ? 'GitHub fallback' : 'CNB preferred')
      sourceBadge.setAttribute('aria-label', sourceLabel(candidate))
      const signedBadge = element('span',
        `pr-preview-update-badge pr-preview-update-badge--signed${candidate.signed ? '' : ' pr-preview-update-badge--unsigned'}`,
        candidate.signed ? 'Signed' : 'Signature not verified')
      head.append(sourceBadge, signedBadge)
      pane.append(head)

      const prLine = element('div', 'pr-preview-update-pr')
      const prNumber = candidate.pr && candidate.pr.number !== null
        ? `#${candidate.pr.number}`
        : ''
      prLine.setAttribute('aria-label', 'PR information (shown for transparency only)')
      const titleText = [candidate.pr ? candidate.pr.title : '', prNumber]
        .filter(Boolean)
        .join(' · ')
      const titleNode = element('div', 'pr-preview-update-pr-title', titleText || 'Untitled pull request')
      const metaNode = element('div', 'pr-preview-update-pr-meta', sourceLabel(candidate))
      prLine.append(titleNode, metaNode)
      pane.append(prLine)

      if (candidate.version) {
        pane.append(element('div', 'pr-preview-update-version',
          `Target version ${candidate.version}`))
      }

      if (candidate.commit && (candidate.commit.sha || candidate.commit.subject)) {
        const commitBlock = element('div', 'pr-preview-update-commit')
        commitBlock.append(element('div', 'pr-preview-update-label', 'Full commit summary'))
        if (candidate.commit.subject) {
          commitBlock.append(element('div', 'pr-preview-update-commit-subject', candidate.commit.subject))
        }
        if (candidate.commit.sha) {
          const shaLine = element('div', 'pr-preview-update-commit-sha',
            `${commitShort(candidate.commit.sha, 12)} ${candidate.commit.sha}`)
          commitBlock.append(shaLine)
        }
        pane.append(commitBlock)
      }

      if (candidate.description) {
        const descriptionBlock = element('div', 'pr-preview-update-description')
        descriptionBlock.append(element('div', 'pr-preview-update-label', 'Change description'))
        descriptionBlock.append(element('div', 'pr-preview-update-description-body', candidate.description))
        pane.append(descriptionBlock)
      }

      return pane
    }

    function buildNonePane() {
      return element('div', 'pr-preview-update-pane pr-preview-update-empty',
        'There are no preview candidates available right now.')
    }

    function buildErrorPane(message) {
      return element('div', 'pr-preview-update-pane pr-preview-update-error',
        `Unable to discover preview candidates automatically: ${message || 'Unknown error'}`)
    }

    function renderBody() {
      if (!mounted) return
      const body = container.querySelector('.pr-preview-update-body')
      body.replaceChildren()
      if (state.phase === 'checking') {
        body.append(panels.checking = buildCheckingPane())
      } else if (state.phase === 'available' && state.candidate) {
        body.append(panels.available = buildAvailablePane(state.candidate))
      } else if (state.phase === 'error') {
        body.append(panels.error = buildErrorPane(state.message))
      } else if (state.phase === 'none') {
        body.append(panels.none = buildNonePane())
      }
      const actionable = ['available', 'error'].includes(state.phase) && state.candidate?.signed === true
      buttons.apply.disabled = !actionable
      buttons.apply.textContent = state.phase === 'error' && state.candidate ? 'Retry update' : 'Update now'
    }

    function handleApply() {
      if (!state.candidate || !callbacks.onApply) return
      buttons.apply.disabled = true
      buttons.apply.textContent = 'Updating…'
      const settle = () => {
        const retry = state.phase === 'error' && state.candidate?.signed === true
        buttons.apply.disabled = !(['available', 'error'].includes(state.phase) && state.candidate?.signed === true)
        buttons.apply.textContent = retry ? 'Retry update' : 'Update now'
      }
      try {
        const result = callbacks.onApply(state.candidate)
        if (result && typeof result.then === 'function') {
          result.then(settle, settle)
        } else {
          settle()
        }
      } catch (error) {
        settle()
      }
    }

    function handleLater() {
      const candidate = state.candidate
      if (callbacks.onLater) {
        try {
          callbacks.onLater(candidate)
        } catch (error) { /* Failure to defer must not prevent the UI from closing */ }
      }
      if (dismissOnLater) hide()
    }

    function handleExit() {
      if (callbacks.onExit) {
        try {
          callbacks.onExit()
        } catch (error) { /* Failure to exit preview must not prevent the UI from closing */ }
      }
      active.exited = true
      hide()
    }

    function mount() {
      if (mounted) return container
      container = document.createElement('div')
      container.id = PANEL_ID
      container.className = 'pr-preview-update-panel'
      container.setAttribute('role', 'region')
      container.setAttribute('aria-label', 'PR preview update')

      const head = element('header', 'pr-preview-update-head')
      head.append(element('h2', 'pr-preview-update-title', 'PR preview update'))
      head.append(element('span', 'pr-preview-update-subtitle', 'Signed candidate · Zero input · CNB preferred'))
      container.append(head)

      const body = element('div', 'pr-preview-update-body')
      container.append(body)

      const actions = element('div', 'pr-preview-update-actions')
      buttons.apply = button('Update now', 'pr-preview-update-button pr-preview-update-button--apply', ACTION_APPLY, handleApply)
      buttons.later = button('Later', 'pr-preview-update-button', ACTION_LATER, handleLater)
      buttons.exit = button('Exit preview', 'pr-preview-update-button pr-preview-update-button--exit', ACTION_EXIT, handleExit)
      actions.append(buttons.apply, buttons.later, buttons.exit)
      container.append(actions)

      panels.note = element('div', 'pr-preview-update-note',
        'If the update fails to start correctly, it will automatically roll back to the current version. You can choose “Exit preview” at any time to restore it.')
      container.append(panels.note)

      const rootNode = options.root
        ? options.root
        : document.querySelector(ROOT_SELECTOR) || document.body
      rootNode.appendChild(container)
      mounted = true
      renderBody()
      return container
    }

    function update(nextState) {
      if (!nextState || typeof nextState !== 'object') return
      if (typeof nextState.phase === 'string') state.phase = nextState.phase
      if (Object.prototype.hasOwnProperty.call(nextState, 'candidate')) {
        state.candidate = normalizeCandidate(nextState.candidate)
      }
      if (typeof nextState.message === 'string') state.message = nextState.message
      if (state.phase === 'available') active.exited = false
      if (mounted) {
        renderBody()
        show()
      }
      return state
    }

    function show() {
      if (mounted) container.hidden = false
    }

    function hide() {
      if (mounted) container.hidden = true
    }

    function destroy() {
      if (mounted && container.parentNode) {
        container.parentNode.removeChild(container)
      }
      mounted = false
      container = null
    }

    function getState() {
      return {
        phase: state.phase,
        candidate: state.candidate ? Object.assign({}, state.candidate) : null,
        message: state.message
      }
    }

    return {
      mount,
      update,
      show,
      hide,
      destroy,
      getState
    }
  }

  function init(options = {}) {
    if (root[INSTALLED_FLAG] && active.controller) return active.controller
    root[INSTALLED_FLAG] = true
    const controller = createPrPreviewUpdate(options)
    active.controller = controller
    active.exited = false
    controller.mount()
    return controller
  }

  root.harnessPrPreviewUpdateIntegration = {
    VERSION,
    init,
    create: createPrPreviewUpdate,
    normalizeCandidate,
    normalizeUpdateItem,
    installActionHref,
    escapeHtml
  }
})(typeof window !== 'undefined' ? window : globalThis)