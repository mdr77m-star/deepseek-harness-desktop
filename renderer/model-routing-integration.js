(function exposeModelRoutingIntegration(root) {
  function selectInitialRoute(state = {}) {
    const explicit = {
      provider: String(state.main?.provider || '').trim(),
      model: String(state.main?.model || '').trim()
    }
    if (state.configured === true || explicit.provider || explicit.model) return explicit

    const providers = (state.providers || []).filter(row => row && String(row.id || '').trim())
    const hasModels = row => Array.isArray(row.models) && row.models.some(model => String(typeof model === 'string' ? model : model?.id || model?.model || model?.name || '').trim())
    const isDeepSeek = row => /deepseek/i.test(`${row.id || ''} ${row.name || ''}`)
    const provider = providers.find(row => isDeepSeek(row) && hasModels(row))
      || providers.find(hasModels)
      || providers.find(isDeepSeek)
      || providers[0]
    if (!provider) return explicit
    const firstModel = (provider.models || []).map(model => String(typeof model === 'string' ? model : model?.id || model?.model || model?.name || '').trim()).find(Boolean) || ''
    return { provider: String(provider.id).trim(), model: firstModel }
  }

  function resolveSubagentDisplay({ inherited = true, mainProvider = '', mainModel = '', independentProvider = '', independentModel = '' } = {}) {
    const provider = String((inherited ? mainProvider : independentProvider) || '').trim()
    const model = String((inherited ? mainModel : independentModel) || '').trim()
    const route = provider && model ? `${provider} / ${model}` : inherited ? 'Waiting for primary model selection' : 'Not fully configured'
    return {
      provider,
      model,
      disabled: Boolean(inherited),
      message: inherited
        ? `Following the primary model. Currently synchronized to ${route}; switch to “Choose separately” to edit.`
        : `Separate selection. Currently set to ${route}; edit the provider and model below.`
    }
  }

  function createModelRoutingSavePayload({ mainProvider = '', mainModel = '', subInherit = true, subProvider = '', subModel = '', basePreset = '' } = {}) {
    return {
      main: {
        provider: String(mainProvider || '').trim(),
        model: String(mainModel || '').trim()
      },
      subagent: {
        inheritMain: subInherit !== false,
        provider: String(subProvider || '').trim(),
        model: String(subModel || '').trim()
      },
      basePreset: String(basePreset || '').trim()
    }
  }

  function mutationTouchesSettingsDialog(records) {
    const selector = '[role="dialog"][aria-modal="true"]'
    const inside = node => {
      const element = node?.nodeType === 1 ? node : node?.parentElement
      return Boolean(element?.matches?.(selector) || element?.closest?.(selector))
    }
    const contains = node => {
      const element = node?.nodeType === 1 ? node : null
      return Boolean(element?.matches?.(selector) || element?.querySelector?.(selector))
    }
    return records.some(record => inside(record.target)
      || [...(record.addedNodes || []), ...(record.removedNodes || [])].some(contains))
  }

  function guestModelRoutingBootstrap(selectInitialRoute, resolveSubagentDisplay, mutationTouchesSettingsDialog) {
    if (window.__HARNESS_DESKTOP_MODEL_ROUTING_INSTALLED__) return
    window.__HARNESS_DESKTOP_MODEL_ROUTING_INSTALLED__ = true

    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character])
    const request = (action, values = {}) => {
      const query = new URLSearchParams(values).toString()
      location.href = `harness-desktop://${action}/${query ? `?${query}` : ''}`
    }

    const style = document.createElement('style')
    style.dataset.harnessDesktop = 'model-routing'
    style.textContent = `
      [data-hd-model-settings-content="true"] { box-sizing:border-box; min-width:0; min-height:0; max-height:calc(100vh - 128px); max-height:calc(100dvh - 128px); overflow-y:auto!important; overscroll-behavior:contain; scrollbar-gutter:stable; padding-bottom:24px; }
      #harness-desktop-model-tabs { position:sticky; z-index:4; top:0; display:flex; width:min(100%,980px); gap:4px; margin:0 0 16px; border-bottom:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-base); }
      #harness-desktop-model-tabs button { min-height:38px; border:0; border-bottom:2px solid transparent; padding:0 14px; color:var(--dsw-alias-label-secondary); background:transparent; font:inherit; cursor:pointer; }
      #harness-desktop-model-tabs button[aria-selected="true"] { border-bottom-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary); font-weight:600; }
      [data-hd-model-native-hidden="true"] { display:none!important; }
      #harness-desktop-model-routing { box-sizing:border-box; width:min(100%,980px); margin:0 0 20px; color:var(--dsw-alias-label-primary); }
      #harness-desktop-model-routing .hd-route-shell, #harness-desktop-model-routing .hd-meter-section { box-sizing:border-box; border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:16px; background:var(--dsw-alias-bg-layer-1); }
      #harness-desktop-model-routing .hd-route-head { display:flex; align-items:center; justify-content:space-between; gap:16px; }
      #harness-desktop-model-routing h2 { margin:0; font-size:16px; line-height:24px; font-weight:500; }
      #harness-desktop-model-routing .hd-route-intro { margin:3px 0 0; color:var(--dsw-alias-label-tertiary); font-size:12px; line-height:18px; }
      #harness-desktop-model-routing .hd-route-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:14px; }
      #harness-desktop-model-routing .hd-route-card { border:1px solid var(--dsw-alias-border-l2); border-radius:12px; padding:13px; background:var(--dsw-alias-bg-module-platform); }
      #harness-desktop-model-routing .hd-route-title { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px; font-size:14px; font-weight:500; }
      #harness-desktop-model-routing .hd-route-field { display:grid; gap:5px; margin-top:9px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      #harness-desktop-model-routing select { box-sizing:border-box; width:100%; height:36px; border:1px solid var(--dsw-alias-border-l2); border-radius:8px; padding:0 10px; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-layer-1); font:inherit; font-size:13px; }
      #harness-desktop-model-routing select:focus { border-color:var(--dsw-alias-brand-primary); outline:none; }
      #harness-desktop-model-routing .hd-route-mode { display:grid; grid-template-columns:1fr 1fr; gap:4px; margin:2px 0 10px; border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:3px; background:var(--dsw-alias-bg-layer-1); }
      #harness-desktop-model-routing .hd-route-mode button { min-height:30px; border-radius:7px; padding:4px 8px; color:var(--dsw-alias-label-secondary); background:transparent; }
      #harness-desktop-model-routing .hd-route-mode button[aria-pressed="true"] { color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-layer-3); box-shadow:0 1px 4px rgba(0,0,0,.08); }
      #harness-desktop-model-routing .hd-route-summary { margin-bottom:2px; border:1px dashed var(--dsw-alias-border-l2); border-radius:9px; padding:8px 10px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; }
      #harness-desktop-model-routing select:disabled { cursor:not-allowed; opacity:.72; background:var(--dsw-alias-bg-layer-3); }
      #harness-desktop-model-routing .hd-route-footer { display:flex; align-items:center; gap:12px; margin-top:14px; }
      #harness-desktop-model-routing .hd-route-status { flex:1; color:var(--dsw-alias-label-tertiary); font-size:12px; line-height:18px; }
      #harness-desktop-model-routing .hd-route-status[data-error="true"] { color:var(--dsw-alias-state-error-primary); }
      #harness-desktop-model-routing button { min-height:34px; border:0; border-radius:17px; padding:6px 15px; color:var(--dsw-alias-label-primary-foreground); background:var(--dsw-alias-button-primary-fill); font:inherit; font-size:13px; cursor:pointer; }
      #harness-desktop-model-routing button:disabled { cursor:default; opacity:.55; }
      #harness-desktop-model-routing .hd-meter-section { margin-top:16px; }
      #harness-desktop-model-routing .hd-meter-head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
      #harness-desktop-model-routing .hd-meter-head h3 { margin:0; font-size:14px; font-weight:500; }
      #harness-desktop-model-routing .hd-meter-head button, #harness-desktop-model-routing .hd-meter-action { min-height:28px; border-radius:14px; padding:4px 11px; font-size:12px; }
      #harness-desktop-model-routing .hd-meter-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin-top:10px; }
      #harness-desktop-model-routing .hd-meter-provider { min-width:0; border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:11px; background:var(--dsw-alias-bg-module-platform); }
      #harness-desktop-model-routing .hd-meter-provider-head { display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; }
      #harness-desktop-model-routing .hd-meter-state { color:var(--dsw-alias-label-tertiary); font-size:11px; }
      #harness-desktop-model-routing .hd-meter-row { margin-top:10px; }
      #harness-desktop-model-routing .hd-meter-row-head { display:flex; align-items:center; justify-content:space-between; gap:8px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      #harness-desktop-model-routing .hd-meter-value { margin-top:4px; font-size:18px; line-height:24px; font-weight:500; }
      #harness-desktop-model-routing .hd-meter-detail, #harness-desktop-model-routing .hd-meter-message { margin-top:5px; color:var(--dsw-alias-label-tertiary); font-size:11px; line-height:17px; }
      #harness-desktop-model-routing .hd-meter-bar { overflow:hidden; height:6px; margin-top:7px; border-radius:3px; background:var(--dsw-alias-bg-layer-3); }
      #harness-desktop-model-routing .hd-meter-bar span { display:block; height:100%; border-radius:inherit; background:var(--dsw-alias-brand-primary); }
      #harness-desktop-model-routing .hd-meter-action { display:inline-block; margin-top:8px; color:var(--dsw-alias-label-primary-foreground); text-decoration:none; background:var(--dsw-alias-button-primary-fill); }
      @media (max-width:760px) { #harness-desktop-model-routing .hd-route-grid { grid-template-columns:1fr; } }
      @media (max-width:760px) { #harness-desktop-model-routing .hd-meter-grid { grid-template-columns:1fr; } }
    `
    document.head.appendChild(style)

    const modelsFor = (state, provider) => state.providers?.find(row => row.id === provider)?.models || []
    const fillSelect = (select, rows, selected, placeholder) => {
      const normalized = rows.map(row => typeof row === 'string' ? { value: row, label: row } : row).filter(row => row.value)
      if (selected && !normalized.some(row => row.value === selected)) normalized.unshift({ value: selected, label: selected })
      const html = `<option value="">${escapeHtml(placeholder)}</option>${normalized.map(row => `<option value="${escapeHtml(row.value)}">${escapeHtml(row.label || row.value)}</option>`).join('')}`
      if (select.innerHTML !== html) select.innerHTML = html
      select.value = selected || ''
    }
    const setSubagentMode = (panel, inherited) => {
      panel.dataset.subInherit = inherited ? 'true' : 'false'
      panel.querySelector('[data-hd-sub-mode="inherit"]').setAttribute('aria-pressed', String(inherited))
      panel.querySelector('[data-hd-sub-mode="independent"]').setAttribute('aria-pressed', String(!inherited))
      panel.querySelectorAll('[data-hd-sub-fields] select').forEach(select => {
        select.disabled = inherited
        select.setAttribute('aria-disabled', String(inherited))
      })
    }

    const percent = value => `${Math.max(0, Math.min(100, Number(value) || 0)).toFixed(0)}%`
    const resetText = seconds => {
      if (!seconds) return ''
      const date = new Date(Number(seconds) * 1000)
      return Number.isNaN(date.getTime()) ? '' : `Resets: ${new Intl.DateTimeFormat('en-US', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date)}`
    }
    const amount = (value, unit) => {
      if (value === null || value === undefined || value === '') return '—'
      const number = Number(value)
      if (!Number.isFinite(number)) return `${escapeHtml(value)}${unit ? ` ${escapeHtml(unit)}` : ''}`
      if (/^[A-Z]{3}$/.test(unit || '')) {
        try { return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: unit }).format(number) } catch {}
      }
      return `${new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 4 }).format(number)}${unit ? ` ${escapeHtml(unit)}` : ''}`
    }
    const renderMeter = meter => {
      if (meter.kind === 'balance') return `
        <div class="hd-meter-row"><div class="hd-meter-row-head"><span>${escapeHtml(meter.label || 'Balance')}</span><span>${escapeHtml(meter.currency || '')}</span></div>
        <div class="hd-meter-value">${amount(meter.total, meter.currency)}</div>
        <div class="hd-meter-detail">Bonus ${amount(meter.granted, meter.currency)} · Topped up ${amount(meter.toppedUp, meter.currency)}</div></div>`
      if (meter.kind === 'usage-window') return `
        <div class="hd-meter-row"><div class="hd-meter-row-head"><span>${escapeHtml(meter.label || 'Plan usage')}</span><span>Remaining ${percent(meter.remainingPercent)}</span></div>
        <div class="hd-meter-bar"><span style="width:${percent(meter.usedPercent)}"></span></div>
        <div class="hd-meter-detail">Used ${percent(meter.usedPercent)}${resetText(meter.resetsAt) ? ` · ${escapeHtml(resetText(meter.resetsAt))}` : ''}</div></div>`
      if (meter.kind === 'spending-budget') return `
        <div class="hd-meter-row"><div class="hd-meter-row-head"><span>${escapeHtml(meter.label || 'Spending limit')}</span><span>Remaining ${percent(meter.remainingPercent)}</span></div>
        <div class="hd-meter-value">${escapeHtml(meter.used)} / ${escapeHtml(meter.limit)}</div>
        <div class="hd-meter-detail">${escapeHtml(resetText(meter.resetsAt))}</div></div>`
      if (meter.kind === 'token-counter') return `
        <div class="hd-meter-row"><div class="hd-meter-row-head"><span>${escapeHtml(meter.label || 'Usage')}</span></div><div class="hd-meter-value">${amount(meter.value, meter.unit)}</div></div>`
      return ''
    }
    const meterStateLabel = snapshot => ({ ready: snapshot.stale ? 'Last result' : 'Live', unsupported: 'Unsupported', 'auth-required': 'Authorization required', unavailable: 'Unavailable', error: 'Refresh failed' })[snapshot.status] || snapshot.status
    const renderMeters = panel => {
      const state = window.__HARNESS_DESKTOP_MODEL_ROUTING_STATE__ || {}
      const metersState = state.meters || {}
      const container = panel.querySelector('[data-hd-meter-grid]')
      const snapshots = metersState.snapshots || []
      container.innerHTML = snapshots.length ? snapshots.map(snapshot => `
        <div class="hd-meter-provider">
          <div class="hd-meter-provider-head"><strong>${escapeHtml(snapshot.provider?.name || snapshot.provider?.id || 'Provider')}</strong><span class="hd-meter-state">${escapeHtml(meterStateLabel(snapshot))}</span></div>
          ${(snapshot.meters || []).map(renderMeter).join('')}
          ${snapshot.message ? `<div class="hd-meter-message">${escapeHtml(snapshot.message)}</div>` : ''}
          ${snapshot.action ? `<a href="#" class="hd-meter-action" data-hd-meter-url="${escapeHtml(snapshot.action.url)}">${escapeHtml(snapshot.action.label)}</a>` : ''}
        </div>`).join('') : `<div class="hd-meter-message">${metersState.error ? `Failed to read usage: ${escapeHtml(metersState.error)}` : 'No providers configured.'}</div>`
      container.querySelectorAll('[data-hd-meter-url]').forEach(link => link.addEventListener('click', event => {
        event.preventDefault()
        request('open-external', { url: link.dataset.hdMeterUrl })
      }))
      const refresh = panel.querySelector('[data-hd-meter-refresh]')
      refresh.disabled = Boolean(metersState.loading)
      refresh.textContent = metersState.loading ? 'Refreshing…' : 'Refresh usage'
    }

    const paint = panel => {
      const state = window.__HARNESS_DESKTOP_MODEL_ROUTING_STATE__ || {}
      const mainProvider = panel.querySelector('[data-hd-main-provider]')
      const mainModel = panel.querySelector('[data-hd-main-model]')
      const subProvider = panel.querySelector('[data-hd-sub-provider]')
      const subModel = panel.querySelector('[data-hd-sub-model]')
      const inherited = panel.dataset.dirty ? panel.dataset.subInherit !== 'false' : state.subagent?.inheritMain !== false
      const providerRows = (state.providers || []).map(row => ({ value: row.id, label: row.name && row.name !== row.id ? `${row.name} (${row.id})` : row.id }))
      const initialMain = selectInitialRoute(state)
      if (!panel.dataset.dirty) {
        panel.dataset.subProvider = state.subagent?.provider || initialMain.provider
        panel.dataset.subModel = state.subagent?.model || initialMain.model
      }
      const mainProviderValue = panel.dataset.dirty ? mainProvider.value : initialMain.provider
      const mainModelValue = panel.dataset.dirty ? mainModel.value : initialMain.model
      fillSelect(mainProvider, providerRows, mainProviderValue, 'Select provider')
      fillSelect(mainModel, modelsFor(state, mainProvider.value).map(value => ({ value, label: value })), mainModelValue, 'Select model')
      const subagentDisplay = resolveSubagentDisplay({
        inherited,
        mainProvider: mainProvider.value,
        mainModel: mainModel.value,
        independentProvider: panel.dataset.subProvider,
        independentModel: panel.dataset.subModel
      })
      fillSelect(subProvider, providerRows, subagentDisplay.provider, 'Select provider')
      fillSelect(subModel, modelsFor(state, subProvider.value).map(value => ({ value, label: value })), subagentDisplay.model, 'Select model')
      setSubagentMode(panel, subagentDisplay.disabled)
      panel.querySelector('[data-hd-sub-summary]').textContent = subagentDisplay.message
      const status = panel.querySelector('[data-hd-route-status]')
      status.dataset.error = state.error ? 'true' : 'false'
      status.textContent = state.error
        ? `Save failed: ${state.error}`
        : state.saved
          ? 'Saved. Primary-model and subagent routing changes take effect in new sessions.'
          : `Based on the ${state.basePreset || 'standard'} agent preset. Settings are stored in the user directory and are not overwritten by official updates.`
      const button = panel.querySelector('[data-hd-route-save]')
      button.disabled = Boolean(state.saving)
      button.textContent = state.saving ? 'Saving…' : 'Save model routing'
      renderMeters(panel)
    }

    const createPanel = () => {
      const panel = document.createElement('section')
      panel.id = 'harness-desktop-model-routing'
      panel.innerHTML = `
        <div class="hd-route-shell">
          <div class="hd-route-head"><div><h2>Primary model and subagents</h2><p class="hd-route-intro">Automatically detect all models offered by each provider and keep manually added custom models.</p></div></div>
          <div class="hd-route-grid">
            <div class="hd-route-card">
              <div class="hd-route-title">Primary model</div>
              <label class="hd-route-field">Provider<select data-hd-main-provider></select></label>
              <label class="hd-route-field">Model<select data-hd-main-model></select></label>
            </div>
            <div class="hd-route-card">
              <div class="hd-route-title">Subagents</div>
              <div class="hd-route-mode"><button type="button" data-hd-sub-mode="inherit">Follow primary model</button><button type="button" data-hd-sub-mode="independent">Choose separately</button></div>
              <div class="hd-route-summary" data-hd-sub-summary role="status" aria-live="polite"></div>
              <div class="hd-route-fields" data-hd-sub-fields>
                <label class="hd-route-field">Provider<select data-hd-sub-provider></select></label>
                <label class="hd-route-field">Model<select data-hd-sub-model></select></label>
              </div>
            </div>
          </div>
          <div class="hd-route-footer"><span class="hd-route-status" data-hd-route-status></span><button type="button" data-hd-route-save>Save model routing</button></div>
        </div>
        <section class="hd-meter-section">
          <div class="hd-meter-head"><div><h3>Account usage</h3><p class="hd-route-intro">Providers may report balances, plan usage, or spending limits.</p></div><button type="button" data-hd-meter-refresh>Refresh usage</button></div>
          <div class="hd-meter-grid" data-hd-meter-grid></div>
        </section>
      `
      panel.querySelectorAll('select').forEach(select => select.addEventListener('change', () => {
        panel.dataset.dirty = 'true'
        if (select.matches('[data-hd-main-provider]')) panel.querySelector('[data-hd-main-model]').value = ''
        if (select.matches('[data-hd-sub-provider]')) {
          panel.dataset.subProvider = select.value
          panel.dataset.subModel = ''
          panel.querySelector('[data-hd-sub-model]').value = ''
        }
        if (select.matches('[data-hd-sub-model]')) panel.dataset.subModel = select.value
        paint(panel)
      }))
      panel.querySelectorAll('[data-hd-sub-mode]').forEach(button => button.addEventListener('click', () => {
        panel.dataset.dirty = 'true'
        setSubagentMode(panel, button.dataset.hdSubMode === 'inherit')
        paint(panel)
      }))
      panel.querySelector('[data-hd-route-save]').addEventListener('click', () => {
        const values = {
          mainProvider: panel.querySelector('[data-hd-main-provider]').value.trim(),
          mainModel: panel.querySelector('[data-hd-main-model]').value.trim(),
          subInherit: panel.dataset.subInherit !== 'false' ? '1' : '0',
          subProvider: panel.querySelector('[data-hd-sub-provider]').value.trim(),
          subModel: panel.querySelector('[data-hd-sub-model]').value.trim()
        }
        request('save-model-routing', values)
      })
      panel.querySelector('[data-hd-meter-refresh]').addEventListener('click', () => request('refresh-provider-meters'))
      return panel
    }

    const applyModelView = (content, panel, tabs, view) => {
      const activeView = view === 'credentials' ? 'credentials' : 'routing'
      tabs.dataset.view = activeView
      tabs.querySelectorAll('button').forEach(button => button.setAttribute('aria-selected', String(button.dataset.hdModelView === activeView)))
      const nativeSections = [...content.children].filter(element => element !== tabs && element !== panel)
      nativeSections.forEach(element => { element.dataset.hdModelNativeHidden = String(activeView !== 'credentials') })
      panel.hidden = activeView !== 'routing'
    }

    const ensureModelTabs = (content, panel) => {
      let tabs = content.querySelector('#harness-desktop-model-tabs')
      if (!tabs) {
        tabs = document.createElement('nav')
        tabs.id = 'harness-desktop-model-tabs'
        tabs.setAttribute('aria-label', 'Model settings sections')
        tabs.innerHTML = '<button type="button" data-hd-model-view="routing">Model routing</button><button type="button" data-hd-model-view="credentials">Providers and API keys</button>'
        tabs.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
          applyModelView(content, panel, tabs, button.dataset.hdModelView)
          content.scrollTop = 0
        }))
        content.insertBefore(tabs, panel)
      }
      applyModelView(content, panel, tabs, tabs.dataset.view || 'routing')
    }

    const mount = () => {
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]')
      if (!dialog) return
      const modelsNav = [...dialog.querySelectorAll('nav button')].find(button => /Models/i.test(button.textContent || ''))
      if (!modelsNav || modelsNav.getAttribute('aria-current') !== 'true') {
        dialog.querySelectorAll('[data-hd-model-native-hidden]').forEach(element => element.removeAttribute('data-hd-model-native-hidden'))
        dialog.querySelectorAll('[data-hd-model-settings-content]').forEach(element => element.removeAttribute('data-hd-model-settings-content'))
        dialog.querySelectorAll('#harness-desktop-model-routing,#harness-desktop-model-tabs').forEach(element => element.remove())
        return
      }
      const content = dialog.querySelector(':scope > nav + div')
      if (!content) return
      content.dataset.hdModelSettingsContent = 'true'
      let panel = content.querySelector('#harness-desktop-model-routing')
      if (!panel) {
        panel = createPanel()
        content.prepend(panel)
        request('refresh-model-routing')
      }
      ensureModelTabs(content, panel)
      paint(panel)
    }

    window.__HARNESS_DESKTOP_RENDER_MODEL_ROUTING__ = mount
    let scheduled = false
    let providerRefreshTimer = null
    const insideRoutingPanel = node => {
      const element = node?.nodeType === 1 ? node : node?.parentElement
      return Boolean(element?.closest?.('#harness-desktop-model-routing,#harness-desktop-model-tabs'))
    }
    const officialModelsChanged = records => {
      const panel = document.querySelector('#harness-desktop-model-routing')
      if (!panel) return false
      return records.some(record => {
        if (insideRoutingPanel(record.target)) return false
        const changed = [...(record.addedNodes || []), ...(record.removedNodes || [])]
        return changed.length === 0 || changed.some(node => !insideRoutingPanel(node))
      })
    }
    const scheduleProviderRefresh = records => {
      if (!officialModelsChanged(records)) return
      clearTimeout(providerRefreshTimer)
      providerRefreshTimer = setTimeout(() => request('refresh-model-routing'), 240)
    }
    new MutationObserver(records => {
      if (!mutationTouchesSettingsDialog(records)) return
      if (!scheduled) {
        scheduled = true
        setTimeout(() => { scheduled = false; mount() }, 80)
      }
      scheduleProviderRefresh(records)
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-current'] })
    setInterval(() => {
      if (document.querySelector('#harness-desktop-model-routing')) request('refresh-provider-meters')
    }, 60 * 1000)
    mount()
  }

  async function install(webview) {
    await webview.executeJavaScript(`(${guestModelRoutingBootstrap.toString()})(${selectInitialRoute.toString()},${resolveSubagentDisplay.toString()},${mutationTouchesSettingsDialog.toString()})`, true)
  }

  async function publish(webview, state) {
    if (!webview.getURL()) return
    const serialized = JSON.stringify(state).replaceAll('<', '\\u003c')
    await webview.executeJavaScript(`window.__HARNESS_DESKTOP_MODEL_ROUTING_STATE__=${serialized};window.__HARNESS_DESKTOP_RENDER_MODEL_ROUTING__?.();`, true)
  }

  root.harnessModelRoutingIntegration = { install, publish, selectInitialRoute, resolveSubagentDisplay, createModelRoutingSavePayload, mutationTouchesSettingsDialog }
})(window)
