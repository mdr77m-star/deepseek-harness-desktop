(() => {
  const api = window.desktopHarness
  const button = document.querySelector('#storageQuickButton')
  const overlay = document.querySelector('#storageOverlay')
  if (!api || !button || !overlay) return

  const closeButton = document.querySelector('#closeStorage')
  const refreshButton = document.querySelector('#refreshStorage')
  const total = document.querySelector('#storageTotal')
  const rootLabel = document.querySelector('#storageRootLabel')
  const categories = document.querySelector('#storageCategories')
  const oldRuntimes = document.querySelector('#storageOldRuntimes')
  const caches = document.querySelector('#storageCaches')
  const oldTemp = document.querySelector('#storageOldTemp')
  const tempDays = document.querySelector('#storageTempDays')
  const previewButton = document.querySelector('#previewStorageCleanup')
  const previewPanel = document.querySelector('#storagePreview')
  const previewSummary = document.querySelector('#storagePreviewSummary')
  const previewList = document.querySelector('#storagePreviewList')
  const confirm = document.querySelector('#storageConfirm')
  const applyButton = document.querySelector('#applyStorageCleanup')
  const message = document.querySelector('#storageMessage')

  const categoryLabels = Object.freeze({
    runtime: 'Runtime',
    'dsh-home': 'Harness data',
    temp: 'Temporary files',
    workspace: 'Workspace'
  })
  let scanState = null
  let activePreview = null

  function formatBytes(value) {
    const bytes = Number(value) || 0
    if (bytes < 1024) return `${bytes} B`
    const units = ['KiB', 'MiB', 'GiB', 'TiB']
    let size = bytes / 1024
    let unit = units[0]
    for (let index = 1; index < units.length && size >= 1024; index += 1) {
      size /= 1024
      unit = units[index]
    }
    return `${size.toFixed(size >= 100 ? 0 : size >= 10 ? 1 : 2)} ${unit}`
  }

  function setMessage(text, error = false) {
    message.textContent = text || ''
    message.classList.toggle('is-error', error)
  }

  function resetPreview() {
    activePreview = null
    confirm.checked = false
    applyButton.disabled = true
    previewPanel.classList.add('hidden')
    previewList.replaceChildren()
  }

  function renderScan(report, status = {}) {
    scanState = report
    const list = Object.entries(report.categories || {})
    const bytes = list.reduce((sum, [, category]) => sum + (Number(category.size) || 0), 0)
    total.textContent = formatBytes(bytes)
    const automatic = status.automaticCache
    const lastRun = automatic?.lastRun
    rootLabel.textContent = automatic?.enabled
      ? `HarnessData local data · App cache is maintained automatically${lastRun?.ok ? ` · Last freed ${formatBytes(lastRun.freedBytes)}` : ''} · Protected data is never cleaned automatically`
      : 'HarnessData local data · Protected data is never cleaned automatically'
    categories.replaceChildren(...list.map(([kind, category]) => {
      const card = document.createElement('div')
      card.className = 'storage-category'
      const name = document.createElement('strong')
      name.textContent = categoryLabels[kind] || kind
      const size = document.createElement('span')
      size.textContent = category.exists ? formatBytes(category.size) : 'Not created yet'
      const count = document.createElement('span')
      count.textContent = category.exists ? `${category.entryCount || 0} top-level item(s)` : '0 items'
      card.append(name, size, count)
      return card
    }))
  }

  async function scan() {
    refreshButton.disabled = true
    total.textContent = 'Scanning…'
    setMessage('Scanning reads directory sizes only and does not modify any data.')
    try {
      const [report, status] = await Promise.all([api.scanStorage(), api.getStorageStatus()])
      renderScan(report, status)
      setMessage('Scan complete. Only app-managed cache older than 7 days is maintained automatically. Other deletions still require preview and confirmation.')
    } catch (error) {
      setMessage(error.message || String(error), true)
      total.textContent = 'Scan failed'
    } finally {
      refreshButton.disabled = false
    }
  }

  function selectedTempEntries() {
    if (!oldTemp.checked || !scanState) return []
    const ageMs = Number(tempDays.value) * 24 * 60 * 60 * 1000
    return (scanState.categories?.temp?.entries || [])
      .filter(entry => !entry.suspicious && Number(entry.ageMs) >= ageMs)
      .map(entry => entry.name)
  }

  function renderPreview(plan) {
    activePreview = plan
    previewPanel.classList.remove('hidden')
    previewSummary.textContent = `${plan.summary.candidates} item(s) · ${formatBytes(plan.summary.freedBytes)}`
    previewList.replaceChildren(...plan.deletions.map(item => {
      const row = document.createElement('li')
      const label = document.createElement('span')
      label.textContent = item.kind === 'runtime-old' ? `Old runtime: ${item.name}` : item.kind === 'cache' ? `Cache: ${item.name}` : `Temporary item: ${item.name}`
      const size = document.createElement('strong')
      size.textContent = formatBytes(item.size)
      row.append(label, size)
      return row
    }))
    if (plan.deletions.length === 0) {
      const empty = document.createElement('li')
      empty.textContent = 'There are no safe cleanup candidates in the selected scope.'
      previewList.append(empty)
    }
    confirm.checked = false
    confirm.disabled = plan.deletions.length === 0
    applyButton.disabled = true
  }

  async function previewCleanup() {
    previewButton.disabled = true
    resetPreview()
    setMessage('Generating a read-only cleanup preview…')
    try {
      const plan = await api.previewStorageCleanup({
        includeOldRuntimes: oldRuntimes.checked,
        includeCaches: caches.checked,
        tempAgeDays: Number(tempDays.value),
        tempEntries: selectedTempEntries()
      })
      renderPreview(plan)
      setMessage('Review every item in the preview. Cleanup runs only after you confirm.')
    } catch (error) {
      setMessage(error.message || String(error), true)
    } finally {
      previewButton.disabled = false
    }
  }

  async function applyCleanup() {
    if (!activePreview || !confirm.checked) return
    applyButton.disabled = true
    confirm.disabled = true
    setMessage('Executing the confirmed cleanup plan…')
    try {
      const result = await api.applyStorageCleanup({ previewId: activePreview.previewId, confirmed: true })
      const applied = (result.applied || []).filter(item => item.applied).length
      resetPreview()
      await scan()
      setMessage(`Cleanup complete: ${applied} item(s), approximately ${formatBytes(result.summary.freedBytes)} freed.`)
    } catch (error) {
      setMessage(error.message || String(error), true)
      confirm.disabled = false
      applyButton.disabled = !confirm.checked
    }
  }

  function open() {
    overlay.classList.remove('hidden')
    overlay.setAttribute('aria-hidden', 'false')
    button.setAttribute('aria-expanded', 'true')
    resetPreview()
    closeButton.focus()
    scan()
  }

  function close() {
    overlay.classList.add('hidden')
    overlay.setAttribute('aria-hidden', 'true')
    button.setAttribute('aria-expanded', 'false')
    resetPreview()
    button.focus()
  }

  button.addEventListener('click', open)
  closeButton.addEventListener('click', close)
  refreshButton.addEventListener('click', () => { resetPreview(); scan() })
  previewButton.addEventListener('click', previewCleanup)
  confirm.addEventListener('change', () => { applyButton.disabled = !activePreview || !confirm.checked })
  applyButton.addEventListener('click', applyCleanup)
  overlay.addEventListener('click', event => { if (event.target === overlay) close() })
  for (const control of [oldRuntimes, caches, oldTemp, tempDays]) control.addEventListener('change', resetPreview)
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !overlay.classList.contains('hidden')) close()
  })
  api.onOpenDataManager?.(target => {
    if (target === 'storage') open()
  })

  window.harnessDesktopStorageManager = Object.freeze({ formatBytes, open, close })
})()
