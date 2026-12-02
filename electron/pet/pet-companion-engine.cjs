const RELATIONSHIP_LEVELS = Object.freeze([
  { at: 0, title: 'First meeting' },
  { at: 4, title: 'Familiar' },
  { at: 12, title: 'In sync' },
  { at: 28, title: 'Trusted' },
  { at: 55, title: 'Partners' },
  { at: 95, title: 'Close friends' },
  { at: 150, title: 'Side by side' },
  { at: 240, title: 'Long-term companions' }
])

const STYLE_VALUES = new Set(['calm', 'warm', 'playful'])
const QUALITY_LABELS = Object.freeze({ refined: 'Refined TOK', standard: 'Standard TOK', fragments: 'TOK fragments' })

function boundedInteger(value, minimum = 0, maximum = Number.MAX_SAFE_INTEGER) {
  const number = Math.floor(Number(value) || 0)
  return Math.min(maximum, Math.max(minimum, number))
}

function relationshipFor(state = {}) {
  const companion = state.companion || {}
  const tasksCompleted = boundedInteger(state.lifetime?.tasksCompleted)
  const activeMinutes = boundedInteger(companion.activeMinutes)
  const points = boundedInteger(state.affection) + Math.floor(tasksCompleted / 3) + Math.floor(activeMinutes / 180)
  let index = 0
  for (let candidate = 1; candidate < RELATIONSHIP_LEVELS.length; candidate += 1) {
    if (points < RELATIONSHIP_LEVELS[candidate].at) break
    index = candidate
  }
  const current = RELATIONSHIP_LEVELS[index]
  const next = RELATIONSHIP_LEVELS[index + 1] || null
  const progress = next
    ? Math.round(((points - current.at) / Math.max(1, next.at - current.at)) * 100)
    : 100
  const interactions = companion.interactions || {}
  const favorite = Object.entries(interactions)
    .filter(([kind]) => ['tap', 'petting', 'play'].includes(kind))
    .sort((left, right) => Number(right[1] || 0) - Number(left[1] || 0))[0]
  return {
    level: index + 1,
    title: current.title,
    points,
    progress: Math.min(100, Math.max(0, progress)),
    nextAt: next?.at ?? null,
    taskStreak: boundedInteger(companion.taskStreak),
    bestTaskStreak: boundedInteger(companion.bestTaskStreak),
    favoriteInteraction: favorite && Number(favorite[1]) > 0 ? favorite[0] : null,
    daysTogether: boundedInteger(companion.daysTogether, companion.firstMetAt ? 1 : 0),
    sessionsTogether: boundedInteger(companion.sessionsTogether)
  }
}

function companionStyle(preferences = {}) {
  return STYLE_VALUES.has(preferences.companionStyle) ? preferences.companionStyle : 'warm'
}

function safeMessage(value) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 96)
}

function localHour(date) {
  return date instanceof Date && Number.isFinite(date.getTime()) ? date.getHours() : 12
}

function greetingFor(date) {
  const hour = localHour(date)
  if (hour < 6) return 'It’s late'
  if (hour < 11) return 'Good morning'
  if (hour < 14) return 'Good afternoon'
  if (hour < 19) return 'Good afternoon'
  return 'Good evening'
}

class PetCompanionEngine {
  constructor({ now = () => new Date(), random = Math.random } = {}) {
    this.now = now
    this.random = random
    this.sequence = 0
    this.lastCue = null
    this.lastCueAt = new Map()
  }

  pick(values) {
    const list = Array.isArray(values) ? values.filter(Boolean) : []
    if (!list.length) return ''
    const index = Math.min(list.length - 1, Math.max(0, Math.floor(this.random() * list.length)))
    return list[index]
  }

  emit(kind, context, { action = null, duration = 3200, cooldownMs = 0, critical = false } = {}) {
    const preferences = context.preferences || {}
    if (!critical && preferences.proactive === false) return null
    const date = this.now()
    const timestamp = date.getTime()
    const previous = this.lastCueAt.get(kind) || 0
    if (!critical && cooldownMs > 0 && timestamp - previous < cooldownMs) return null
    const message = safeMessage(context.message)
    if (!message) return null
    this.lastCueAt.set(kind, timestamp)
    this.lastCue = {
      id: `${kind}:${timestamp}:${++this.sequence}`,
      kind,
      message,
      action,
      duration: boundedInteger(duration, 1200, 8000),
      critical: Boolean(critical),
      at: date.toISOString()
    }
    return this.lastCue
  }

  awakening({ state = {}, preferences = {}, awayMinutes = 0 } = {}) {
    const style = companionStyle(preferences)
    const relationship = relationshipFor(state)
    const completed = boundedInteger(state.lifetime?.tasksCompleted)
    const awayHours = Math.floor(boundedInteger(awayMinutes) / 60)
    const greeting = greetingFor(this.now())
    const message = awayHours >= 20 && completed > 0
      ? {
          calm: `Welcome back. We’ve completed ${completed} tasks together.`,
          warm: `Welcome back! I still remember the ${completed} tasks we completed together.`,
          playful: `Maid Whale reporting for duty! I remember all ${completed} of our shared tasks.`
        }[style]
      : {
          calm: `${greeting}. Maid Whale is ready. I’ll let you know when a task needs attention.`,
          warm: `${greeting}! Our ${relationship.title} Lv.${relationship.level} journey continues.`,
          playful: `${greeting}! Maid Whale is back on patrol. Let’s keep today’s task waters in view.`
        }[style]
    return this.emit('awakening', { preferences, message }, { action: 'wave', duration: 3600, cooldownMs: 30_000 })
  }

  taskStarted({ state = {}, preferences = {}, running = 1 } = {}) {
    const style = companionStyle(preferences)
    const daily = state.companion?.daily || {}
    const streak = boundedInteger(state.companion?.taskStreak)
    let message
    if (running > 1) {
      message = {
        calm: `${running} tasks are in progress. I’ll prioritize anything that needs your attention.`,
        warm: `${running} tasks are running at once. I’ll keep an eye on the milestones that need you.`,
        playful: `Multi-task patrol is on: ${running} tasks are running. I’ll be your lookout!`
      }[style]
    } else if (streak >= 3) {
      message = {
        calm: `Task started. You’ve completed ${streak} tasks in a row so far.`,
        warm: `That streak of ${streak} completed tasks is still going. I’ll stay with you for this one.`,
        playful: `${streak} wins in a row! Let’s add another one.`
      }[style]
    } else if (boundedInteger(daily.tasks) === 0) {
      message = {
        calm: 'Your first task of the day has started. I’ll let you know when you’re needed.',
        warm: 'The first task of the day is underway. I’ll quietly keep you company and call when needed.',
        playful: 'First mission of the day! I’ll keep watch with you.'
      }[style]
    } else {
      message = {
        calm: 'Task started. I’ll let you know when its status changes.',
        warm: 'A new task is underway. I’ll stay with you and watch the progress.',
        playful: 'A new task wave is here. Let’s go!'
      }[style]
    }
    return this.emit('task-started', { preferences, message }, { duration: 3000, cooldownMs: 8_000 })
  }

  needsInput({ preferences = {} } = {}) {
    const style = companionStyle(preferences)
    const message = {
      calm: 'This step needs your decision. Tap me to return to the task.',
      warm: 'The task has reached a point where you need to decide. Tap me to jump right back in.',
      playful: 'A decision point detected! Tap me to return and make the call.'
    }[style]
    return this.emit('needs-input', { preferences, message }, { duration: 5200, critical: true })
  }

  inputResolved({ preferences = {} } = {}) {
    const style = companionStyle(preferences)
    const message = {
      calm: 'Your decision is in. The task can continue.',
      warm: 'Got it! The task is moving forward. I’ll keep watching the progress.',
      playful: 'Decision received. We’re back on course!'
    }[style]
    return this.emit('input-resolved', { preferences, message }, { duration: 2600, cooldownMs: 10_000 })
  }

  taskBlocked({ preferences = {}, cancelled = false } = {}) {
    const style = companionStyle(preferences)
    const message = cancelled
      ? {
          calm: 'The task has stopped. You can restart it whenever you are ready.',
          warm: 'Let’s pause this task here. We can start again when you’re ready.',
          playful: 'Let’s head back for now, restock, and launch another round later.'
        }[style]
      : {
          calm: 'The task encountered a problem. Tap me to review the error.',
          warm: 'The task is stuck. Tap me to take a look; I’ll keep the context safe meanwhile.',
          playful: 'Obstacle ahead! Tap me to return. We’ll find a way through together.'
        }[style]
    return this.emit(cancelled ? 'task-cancelled' : 'task-blocked', { preferences, message }, { duration: 5200, critical: !cancelled })
  }

  taskCompleted({ state = {}, preferences = {}, quantity = 0, quality = 'standard' } = {}) {
    const style = companionStyle(preferences)
    const daily = state.companion?.daily || {}
    const streak = boundedInteger(state.companion?.taskStreak)
    const today = boundedInteger(daily.completed)
    const tok = boundedInteger(quantity)
    const reward = tok > 0 ? `, earned +${tok} ${QUALITY_LABELS[quality] || QUALITY_LABELS.standard}` : ''
    const streakText = streak >= 2 ? `, ${streak} tasks completed in a row` : ''
    const message = {
      calm: `Task number ${today} completed today${streakText}${reward}.`,
      warm: `Task number ${today} completed successfully${streakText}${reward}. Great work!`,
      playful: `Task ${today} is done${streakText}${reward}! Time to celebrate.`
    }[style]
    return this.emit('task-completed', { preferences, message }, { duration: 5600, critical: true })
  }

  interaction({ state = {}, preferences = {}, kind = 'tap', previousLevel = null } = {}) {
    const style = companionStyle(preferences)
    const relationship = relationshipFor(state)
    const leveledUp = Number(previousLevel) > 0 && relationship.level > Number(previousLevel)
    let message
    if (leveledUp) {
      message = {
        calm: `Companion level increased to “${relationship.title}” Lv.${relationship.level}.`,
        warm: `Our bond has grown to “${relationship.title}” Lv.${relationship.level}!`,
        playful: `Bond level up! “${relationship.title}” Lv.${relationship.level} unlocked.`
      }[style]
    } else if (kind === 'petting') {
      message = {
        calm: `Interaction recorded. Current bond level: Lv.${relationship.level}.`,
        warm: `That feels nice. I’ll remember that you like being petted this way. Bond Lv.${relationship.level}.`,
        playful: `Petting energy fully charged! Bond Lv.${relationship.level}.`
      }[style]
    } else if (kind === 'play') {
      message = {
        calm: 'Interaction recorded.',
        warm: 'Even my tail has a mind of its own.',
        playful: 'You caught my tail—counterattack!'
      }[style]
    } else {
      message = {
        calm: 'I’m here.',
        warm: 'I’m here. Tap the menu whenever you want to check on a task.',
        playful: 'Maid Whale is online and ready when you are!'
      }[style]
    }
    return this.emit('interaction', { preferences, message }, { duration: 2800, cooldownMs: leveledUp ? 0 : 45_000 })
  }

  longRunning({ preferences = {}, elapsedMinutes = 0 } = {}) {
    const style = companionStyle(preferences)
    if (style === 'calm') return null
    const minutes = boundedInteger(elapsedMinutes)
    const message = style === 'playful'
      ? `This task has been running for ${minutes} minutes. I’m still keeping watch and will let you know when you’re needed.`
      : `This task has been running for ${minutes} minutes. I’m keeping an eye on it and will let you know when you’re needed.`
    return this.emit('long-running', { preferences, message }, { duration: 4200, cooldownMs: 20 * 60_000 })
  }
}

module.exports = {
  PetCompanionEngine,
  QUALITY_LABELS,
  RELATIONSHIP_LEVELS,
  companionStyle,
  relationshipFor,
  safeMessage
}
