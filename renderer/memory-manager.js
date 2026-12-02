(() => {
  const api = window.desktopHarness
  const button = document.querySelector('#memoryQuickButton')
  const overlay = document.querySelector('#memoryOverlay')
  if (!api || !button || !overlay) return

  // ---- UI ↔ backend contract (Schema v2, backward compatible; backend: electron/bridge/memory-service.cjs) ----
  // Optional entry fields (undefined in v1; the UI always falls back to safe defaults):
  //   status       lifecycle: candidate | active | stale | superseded | conflict | archived
  //                defaults to active; the reader also accepts lifecycle / lifecycleStatus / state aliases.
  //   scopeType    scope type: personal | project | team | task (alias: scope)
  //   scopeRef     scope reference
  //   sourceType   source type: manual | session | goal | task | file | import
  //   sourceRef    source reference; v1 sourceSessionId is still displayed as the source.
  //   revision     positive integer revision; defaults to 1.
  //   verifiedAt   verification time; expiresAt expiration time; pinned is a pin; supersedesId links an entry.
  // Writes always go through api.updateMemory(id, patch):
  //   lifecycle change → { status: 'active' | 'archived' } (approve candidate / archive / reactivate;
  //                     stale/superseded/conflict are set by the backend)
  //   never recall → { recallPolicy: 'never' | 'auto' } (natively supported since v1)
  //   correction      → { title, content, tags }
  // listMemories / searchMemories filters: { status, scopeType } (v1 safely ignores unknown keys;
  //   this page also filters complete result pages client-side so filtering still works with v1).
  // status().counts may include candidates/active/stale…; falls back to entries when absent.
  // Keep the default private (reject sensitive content; users can disable it), secure deletion, and accessibility unchanged.

  const MEMORY_STATUS = Object.freeze({
    CANDIDATE: 'candidate',
    ACTIVE: 'active',
    STALE: 'stale',
    SUPERSEDED: 'superseded',
    CONFLICT: 'conflict',
    ARCHIVED: 'archived'
  })
  const MEMORY_STATUS_VALUES = new Set(Object.values(MEMORY_STATUS))
  const STATUS_LABELS = Object.freeze({
    candidate: 'Pending approval',
    active: 'Active',
    stale: 'Expired',
    superseded: 'Superseded',
    conflict: 'Conflict',
    archived: 'Disabled'
  })
  const STATUS_MESSAGES = Object.freeze({
    active: 'This memory was re-enabled and now participates in automatic recall.',
    archived: 'This memory was disabled (archived) and will no longer appear in automatic recall.',
    stale: 'This memory was marked as expired.',
    superseded: 'This memory was marked as superseded.',
    conflict: 'This memory was marked as a conflict.'
  })
  const SCOPE_LABELS = Object.freeze({
    personal: 'Personal',
    project: 'Project',
    team: 'Team',
    task: 'Task'
  })
  const SOURCE_LABELS = Object.freeze({
    manual: 'Manual',
    session: 'Session',
    goal: 'Goal',
    task: 'Task',
    file: 'File',
    import: 'Import'
  })
  const STATUS_PATCH_KEY = 'status'
  const MAX_PAGE_SIZE = 200
  const MAX_LOAD_ENTRIES = 1000 // v1 defaults to maxEntries=1000; this is the pagination limit

  const closeButton = document.querySelector('#closeMemory')
  const statusTitle = document.querySelector('#memoryStatusTitle')
  const statusDetail = document.querySelector('#memoryStatusDetail')
  const enableToggle = document.querySelector('#memoryEnableToggle')
  const enabledContent = document.querySelector('#memoryEnabledContent')
  const sensitivity = document.querySelector('#memorySensitivity')
  const autoRecall = document.querySelector('#memoryAutoRecall')
  const autoCapture = document.querySelector('#memoryAutoCapture')
  const titleInput = document.querySelector('#memoryTitleInput')
  const contentInput = document.querySelector('#memoryContentInput')
  const tagsInput = document.querySelector('#memoryTagsInput')
  const addButton = document.querySelector('#memoryAdd')
  const searchInput = document.querySelector('#memorySearchInput')
  const searchButton = document.querySelector('#memorySearch')
  const refreshButton = document.querySelector('#memoryRefresh')
  const stateFilter = document.querySelector('#memoryStateFilter')
  const scopeFilter = document.querySelector('#memoryScopeFilter')
  const results = document.querySelector('#memoryResults')
  const exportButton = document.querySelector('#memoryExport')
  const deleteAllConfirm = document.querySelector('#memoryDeleteAllConfirm')
  const deleteExports = document.querySelector('#memoryDeleteExports')
  const deleteAllButton = document.querySelector('#memoryDeleteAll')
  const message = document.querySelector('#memoryMessage')
  let state = null
  let activeStatus = 'all'
  let activeScope = 'all'
  const cardEntries = new WeakMap()

  function setMessage(text, error = false) {
    message.textContent = text || ''
    message.classList.toggle('is-error', error)
  }

  function formatTime(value) {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString()
  }

  /** Read lifecycle fields backward-compatibly; entries without a field in v1 are treated as active. */
  function statusOf(entry) {
    const value = entry.status ?? entry.lifecycle ?? entry.lifecycleStatus ?? entry.state
    return MEMORY_STATUS_VALUES.has(value) ? value : MEMORY_STATUS.ACTIVE
  }

  function scopeTypeOf(entry) {
    const value = entry.scopeType ?? entry.scope
    return typeof value === 'string' && value.trim() ? value.trim() : null
  }

  function scopeLabelOf(entry) {
    const type = scopeTypeOf(entry)
    if (!type) return null
    const label = SCOPE_LABELS[type] || type
    const ref = typeof entry.scopeRef === 'string' && entry.scopeRef.trim() ? entry.scopeRef.trim() : ''
    return ref ? `${label}（${ref}）` : label
  }

  function sourceOf(entry) {
    const type = entry.sourceType
    const ref = typeof entry.sourceRef === 'string' && entry.sourceRef.trim() ? entry.sourceRef.trim() : null
    const session = typeof entry.sourceSessionId === 'string' && entry.sourceSessionId.trim() ? entry.sourceSessionId.trim() : null
    if (type && SOURCE_LABELS[type]) return [SOURCE_LABELS[type], ref || session].filter(Boolean).join(' ')
    return ref || session || 'This device'
  }

  function revisionOf(entry) {
    const value = Number(entry.revision)
    return Number.isInteger(value) && value > 0 ? value : 1
  }

  function renderStatus(next) {
    state = next
    const enabled = next.enabled === true
    const counts = next.counts || {}
    const perState = [
      ['candidates', 'Candidates'],
      ['active', 'Active'],
      ['stale', 'Expired'],
      ['superseded', 'Superseded'],
      ['conflict', 'Conflicts'],
      ['archived', 'Disabled']
    ].filter(([key]) => Number(counts[key]) > 0)
    statusTitle.textContent = enabled
      ? perState.length
        ? `Saved ${counts.entries ?? 0} local memories (${perState.map(([key, label]) => `${label}: ${counts[key]}`).join(' · ')})`
        : `Saved ${counts.entries ?? 0} local memories`
      : 'Local memory is disabled'
    let detail = `${next.fts5 ? 'FTS5 local full-text search' : 'Local fallback search'} · ${next.secureDelete ? 'Secure deletion enabled' : 'Secure deletion unavailable'} · Database: HarnessData/memory`
    if (enabled && Number(counts.candidates ?? 0) > 0) {
      detail += `. ${counts.candidates} candidate memory item(s) are awaiting review and will enter automatic recall only after approval`
    }
    statusDetail.textContent = enabled ? detail : 'Disabled. The database is preserved but will not be read or written. You can delete everything below.'
    enableToggle.textContent = enabled ? 'Disable local memory' : 'Enable local memory'
    enableToggle.disabled = false
    enabledContent.classList.toggle('hidden', !enabled)
    sensitivity.value = (next.preferences?.sensitivityMode ?? next.limits?.sensitivityMode ?? 'reject') === 'redact' ? 'redact' : 'reject'
    autoRecall.checked = next.preferences?.autoRecall === true
    autoCapture.checked = next.preferences?.autoCapture === true
    if (!enabled) results.replaceChildren()
  }

  function actionButton(container, label, variant, onClick) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.dataset.action = variant
    btn.textContent = label
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        await onClick()
      } catch (error) {
        setMessage(error.message || String(error), true)
        btn.disabled = false
      }
    })
    container.append(btn)
    return btn
  }

  function renderEntryCard(entry, matchInfo = false) {
    const status = statusOf(entry)
    const card = document.createElement('article')
    card.className = `memory-result is-${status}`
    card.dataset.memoryId = entry.id
    cardEntries.set(card, entry)

    const header = document.createElement('header')
    const titleWrap = document.createElement('div')
    titleWrap.className = 'memory-result-title'
    const title = document.createElement('strong')
      title.textContent = entry.title || entry.kind || 'Untitled memory'
    titleWrap.append(title)
    const badge = document.createElement('span')
    badge.className = `memory-badge is-${status}`
    badge.textContent = STATUS_LABELS[status] || status
    titleWrap.append(badge)
    if (entry.recallPolicy === 'never') {
      const never = document.createElement('span')
      never.className = 'memory-badge is-never'
      never.textContent = 'Never recall'
      titleWrap.append(never)
    }
    if (entry.pinned === true) {
      const pinned = document.createElement('span')
      pinned.className = 'memory-badge is-pinned'
      pinned.textContent = 'Pinned'
      titleWrap.append(pinned)
    }
    const actions = document.createElement('div')
    actions.className = 'memory-result-actions'
    if (status === MEMORY_STATUS.CANDIDATE) {
      actionButton(actions, 'Approve candidate', 'approve', () => setStatus(entry.id, status, MEMORY_STATUS.ACTIVE))
    } else if (status === MEMORY_STATUS.ACTIVE) {
      actionButton(actions, 'Disable', 'disable', () => setStatus(entry.id, status, MEMORY_STATUS.ARCHIVED))
    } else if (status === MEMORY_STATUS.STALE || status === MEMORY_STATUS.SUPERSEDED || status === MEMORY_STATUS.CONFLICT || status === MEMORY_STATUS.ARCHIVED) {
      actionButton(actions, 'Reactivate', 'reuse', () => setStatus(entry.id, status, MEMORY_STATUS.ACTIVE))
    }
    if (entry.recallPolicy === 'never') {
      actionButton(actions, 'Resume recall', 'recall', () => setRecallPolicy(entry.id, 'auto'))
    } else {
      actionButton(actions, 'Never recall', 'recall', () => setRecallPolicy(entry.id, 'never'))
    }
    actionButton(actions, 'Edit', 'edit', () => startEdit(card, entry))
    actionButton(actions, 'Delete', 'danger', () => removeEntry(entry.id))
    header.append(titleWrap, actions)

    const content = document.createElement('p')
    content.className = 'memory-result-content'
    content.textContent = entry.content

    const meta = document.createElement('small')
    const parts = [`Updated ${formatTime(entry.updatedAt)}`, `Source: ${sourceOf(entry)}`, `v${revisionOf(entry)}`]
    const scope = scopeLabelOf(entry)
    if (scope) parts.push(`Scope: ${scope}`)
    parts.push(entry.verifiedAt ? `Verified ${formatTime(entry.verifiedAt)}` : 'Not verified')
    if (entry.expiresAt) parts.push(`Expires ${formatTime(entry.expiresAt)}`)
    if (entry.supersedesId) parts.push(`Linked entry: ${entry.supersedesId}`)
    const tags = Array.isArray(entry.tags) && entry.tags.length ? ` · ${entry.tags.join('、')}` : ''
    const matched = matchInfo && entry.matched?.length ? ` · Matches: ${entry.matched.join(', ')}` : ''
    meta.textContent = `${parts.join(' · ')}${tags}${matched}`
    card.append(header, content, meta)
    return card
  }

  function renderEntries(entries, matchInfo = false) {
    results.replaceChildren()
    if (!entries.length) {
      const empty = document.createElement('p')
      empty.textContent = matchInfo ? 'No matching local memories.' : 'No local memories match these filters.'
      results.append(empty)
      return
    }
    for (const entry of entries) results.append(renderEntryCard(entry, matchInfo))
  }

  function startEdit(card, entry) {
    if (card.querySelector('.memory-edit-form')) return
    const form = document.createElement('form')
    form.className = 'memory-edit-form'
    form.setAttribute('aria-label', 'Edit memory and correction')
    const titleInputEl = document.createElement('input')
    titleInputEl.type = 'text'
    titleInputEl.maxLength = 200
    titleInputEl.placeholder = 'Title (optional)'
    titleInputEl.value = entry.title || ''
    const contentArea = document.createElement('textarea')
    contentArea.maxLength = 20000
    contentArea.rows = 4
    contentArea.placeholder = 'Memory content'
    contentArea.value = entry.content
    const tagsField = document.createElement('input')
    tagsField.type = 'text'
    tagsField.maxLength = 300
    tagsField.placeholder = 'Tags, separated by commas'
    tagsField.value = Array.isArray(entry.tags) ? entry.tags.join('、') : ''
    const row = document.createElement('div')
    const saveBtn = document.createElement('button')
    saveBtn.type = 'submit'
    saveBtn.className = 'primary'
    saveBtn.textContent = 'Save'
    const cancelBtn = document.createElement('button')
    cancelBtn.type = 'button'
    cancelBtn.textContent = 'Cancel'
    row.append(saveBtn, cancelBtn)
    form.append(titleInputEl, contentArea, tagsField, row)
    form.addEventListener('submit', async event => {
      event.preventDefault()
      const nextTitle = titleInputEl.value.trim()
      const nextContent = contentArea.value.trim()
      if (!nextContent) return setMessage('Memory content cannot be empty.', true)
      saveBtn.disabled = true
      try {
        await api.updateMemory(entry.id, {
          title: nextTitle,
          content: nextContent,
          tags: tagsField.value.split(/[,，]/u).map(value => value.trim()).filter(Boolean)
        })
        setMessage('Memory correction saved.')
        await loadAll()
      } catch (error) {
        setMessage(error.code === 'HIGH_RISK_REJECTED' ? 'A password, token, cookie, bank card, or verification code was detected. Saving was blocked.' : (error.message || String(error)), true)
        saveBtn.disabled = false
      }
    })
    cancelBtn.addEventListener('click', () => cancelEdit(card))
    const contentEl = card.querySelector('.memory-result-content')
    contentEl.replaceWith(form)
    titleInputEl.focus()
  }

  function cancelEdit(card) {
    const entry = cardEntries.get(card)
    if (!entry) return
    card.replaceWith(renderEntryCard(entry, false))
  }

  async function setStatus(id, from, target) {
    const result = await api.updateMemory(id, { [STATUS_PATCH_KEY]: target })
    const applied = statusOf(result) === target
    setMessage(applied
      ? (from === MEMORY_STATUS.CANDIDATE && target === MEMORY_STATUS.ACTIVE
          ? 'Candidate memory approved. It now participates in automatic recall.'
          : (STATUS_MESSAGES[target] || `Status updated to “${STATUS_LABELS[target]}”.`))
      : `Requested status “${STATUS_LABELS[target]}”. The current memory service does not support this status field yet; it will take effect after an upgrade.`)
    await loadAll()
  }

  async function setRecallPolicy(id, policy) {
    await api.updateMemory(id, { recallPolicy: policy })
    setMessage(policy === 'never' ? 'Set to never recall. This memory will not appear in automatic recall results.' : 'Automatic recall has been restored.')
    await loadAll()
  }

  async function removeEntry(id) {
    await api.deleteMemory(id)
    setMessage('This local memory was deleted.')
    await loadAll()
  }

  /** Page through all entries (up to MAX_LOAD_ENTRIES) and pass status/scopeType to the backend for v2 server-side filtering. */
  async function fetchAllEntries() {
    const collected = []
    const options = { page: 1, pageSize: MAX_PAGE_SIZE }
    if (activeStatus !== 'all') options.status = activeStatus
    if (activeScope !== 'all') options.scopeType = activeScope
    let page = 1
    for (;;) {
      const response = await api.listMemories({ ...options, page })
      const entries = Array.isArray(response.entries) ? response.entries : []
      collected.push(...entries)
      const total = Math.max(collected.length, Number(response.total ?? 0))
      const pages = Number(response.pages ?? Math.ceil(total / MAX_PAGE_SIZE))
      if (!entries.length || collected.length >= total || collected.length >= MAX_LOAD_ENTRIES || page >= pages) break
      page += 1
    }
    return collected
  }

  /** Client-side fallback filtering keeps filters working with any backend version when v1 ignores status/scopeType. */
  function filterEntries(entries) {
    let out = entries
    if (activeStatus !== 'all') out = out.filter(entry => statusOf(entry) === activeStatus)
    if (activeScope !== 'all') out = out.filter(entry => scopeTypeOf(entry) === activeScope)
    return out
  }

  function populateScopeOptions(entries) {
    const scopes = new Set()
    for (const entry of entries) {
      const scope = scopeTypeOf(entry)
      if (scope) scopes.add(scope)
    }
    const values = [...scopes].sort((a, b) => a.localeCompare(b))
    const current = scopeFilter.value
    scopeFilter.replaceChildren()
    const all = document.createElement('option')
    all.value = 'all'
    all.textContent = 'All scopes'
    scopeFilter.append(all)
    for (const value of values) {
      const option = document.createElement('option')
      option.value = value
      option.textContent = SCOPE_LABELS[value] || value
      scopeFilter.append(option)
    }
    scopeFilter.value = values.includes(current) ? current : 'all'
    if (scopeFilter.value !== current) activeScope = scopeFilter.value
  }

  async function refreshStatus() {
    renderStatus(await api.getMemoryStatus())
  }

  async function loadAll() {
    if (!state?.enabled) return
    try {
      const entries = await fetchAllEntries()
      if (activeScope === 'all') populateScopeOptions(entries)
      renderEntries(filterEntries(entries))
      await refreshStatus()
    } catch (error) {
      setMessage(error.message || String(error), true)
    }
  }

  async function open() {
    overlay.classList.remove('hidden')
    overlay.setAttribute('aria-hidden', 'false')
    button.setAttribute('aria-expanded', 'true')
    closeButton.focus()
    deleteAllConfirm.checked = false
    deleteExports.checked = false
    deleteAllButton.disabled = true
    stateFilter.value = 'all'
    scopeFilter.value = 'all'
    activeStatus = 'all'
    activeScope = 'all'
    setMessage('')
    try {
      await refreshStatus()
      if (state.enabled) await loadAll()
    } catch (error) {
      setMessage(error.message || String(error), true)
    }
  }

  function close() {
    overlay.classList.add('hidden')
    overlay.setAttribute('aria-hidden', 'true')
    button.setAttribute('aria-expanded', 'false')
    button.focus()
  }

  async function toggleEnabled() {
    enableToggle.disabled = true
    setMessage(state?.enabled ? 'Disabling local memory…' : 'Creating the local memory database…')
    try {
      renderStatus(await api.setMemoryEnabled(!state?.enabled))
      if (state.enabled) await loadAll()
      setMessage(state.enabled ? 'Local memory is enabled. In the background it stores only stable preferences and project constraints; sensitive content is rejected or redacted.' : 'Local memory is disabled. The existing database is preserved but will not be read or written.')
    } catch (error) {
      setMessage(error.message || String(error), true)
    } finally {
      enableToggle.disabled = false
    }
  }

  async function savePreferences() {
    try {
      renderStatus(await api.setMemoryPreferences({ sensitivityMode: sensitivity.value, autoRecall: autoRecall.checked, autoCapture: autoCapture.checked }))
      setMessage('Memory privacy preferences saved.')
    } catch (error) {
      setMessage(error.message || String(error), true)
    }
  }

  async function addMemory() {
    const content = contentInput.value.trim()
    if (!content) return setMessage('Enter the memory content you want to save.', true)
    addButton.disabled = true
    try {
      await api.addMemory({
        kind: 'preference',
        title: titleInput.value.trim(),
        content,
        tags: tagsInput.value.split(/[,，]/u).map(value => value.trim()).filter(Boolean),
        sensitivity: 0,
        recallPolicy: 'auto'
      })
      titleInput.value = ''
      contentInput.value = ''
      tagsInput.value = ''
      await loadAll()
      setMessage('Saved to local memory.')
    } catch (error) {
      setMessage(error.code === 'HIGH_RISK_REJECTED' ? 'A password, token, cookie, bank card, or verification code was detected. Saving was blocked.' : (error.message || String(error)), true)
    } finally {
      addButton.disabled = false
    }
  }

  async function search() {
    const query = searchInput.value.trim()
    if (!query) return loadAll()
    searchButton.disabled = true
    try {
      const options = { maxResults: 50 }
      if (activeStatus !== 'all') options.status = activeStatus
      if (activeScope !== 'all') options.scopeType = activeScope
      const response = await api.searchMemories(query, options)
      const hits = filterEntries(Array.isArray(response.hits) ? response.hits : [])
      renderEntries(hits, true)
      setMessage(`Found ${hits.length} item(s) using ${response.source === 'like' ? 'local fallback search' : 'local full-text search'}.`)
    } catch (error) {
      setMessage(error.message || String(error), true)
    } finally {
      searchButton.disabled = false
    }
  }

  button.addEventListener('click', open)
  closeButton.addEventListener('click', close)
  overlay.addEventListener('click', event => { if (event.target === overlay) close() })
  enableToggle.addEventListener('click', toggleEnabled)
  sensitivity.addEventListener('change', savePreferences)
  autoRecall.addEventListener('change', savePreferences)
  autoCapture.addEventListener('change', savePreferences)
  addButton.addEventListener('click', addMemory)
  searchButton.addEventListener('click', search)
  searchInput.addEventListener('keydown', event => { if (event.key === 'Enter') search() })
  refreshButton.addEventListener('click', loadAll)
  stateFilter.addEventListener('change', () => {
    activeStatus = stateFilter.value
    loadAll()
  })
  scopeFilter.addEventListener('change', () => {
    activeScope = scopeFilter.value
    loadAll()
  })
  exportButton.addEventListener('click', async () => {
    exportButton.disabled = true
    try {
      const exported = await api.exportMemories()
      setMessage(`Exported ${exported.count} memories to HarnessData/memory-exports.`)
    } catch (error) { setMessage(error.message || String(error), true) }
    finally { exportButton.disabled = false }
  })
  deleteAllConfirm.addEventListener('change', () => { deleteAllButton.disabled = !deleteAllConfirm.checked })
  deleteAllButton.addEventListener('click', async () => {
    if (!deleteAllConfirm.checked) return
    deleteAllButton.disabled = true
    try {
      const response = await api.deleteAllMemories({ confirmed: true, deleteExports: deleteExports.checked })
      deleteAllConfirm.checked = false
      deleteExports.checked = false
      await loadAll()
      setMessage(`Securely erased ${response.deleted} local memories and cleared audit metadata; removed ${response.deletedExports || 0} exported copies.`)
    } catch (error) {
      setMessage(error.message || String(error), true)
      deleteAllButton.disabled = !deleteAllConfirm.checked
    }
  })
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || overlay.classList.contains('hidden')) return
    const activeEdit = results.querySelector('.memory-edit-form')
    if (activeEdit) {
      const card = activeEdit.closest('.memory-result')
      if (card) cancelEdit(card)
      return
    }
    close()
  })
  api.onOpenDataManager?.(target => {
    if (target === 'memory') open()
  })

  window.harnessDesktopMemoryManager = Object.freeze({ open, close })
})()
