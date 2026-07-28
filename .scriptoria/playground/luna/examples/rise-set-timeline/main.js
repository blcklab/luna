function asNumber(value, fallback = 0) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value))
}

function utcDate(dateValue, hourValue = 12) {
  const hour = clamp(Math.trunc(asNumber(hourValue, 12)), 0, 23)
  return new Date(`${String(dateValue)}T${String(hour).padStart(2, '0')}:00:00.000Z`)
}

function timezoneValue(value) {
  const timezone = String(value || 'UTC')
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: timezone }).format(new Date())
    return timezone
  } catch {
    return 'UTC'
  }
}

function round(value, digits = 2) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function formatTime(value, timezone = 'UTC') {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezoneValue(timezone),
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(value)
}

function formatDate(value, timezone = 'UTC') {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezoneValue(timezone),
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(value)
}

function shortDate(value, timezone = 'UTC') {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezoneValue(timezone),
    month: 'short',
    day: 'numeric',
  }).format(value)
}

function phaseIcon(name) {
  return ({
    new: '🌑',
    'waxing-crescent': '🌒',
    'first-quarter': '🌓',
    'waxing-gibbous': '🌔',
    full: '🌕',
    'waning-gibbous': '🌖',
    'last-quarter': '🌗',
    'waning-crescent': '🌘',
  })[name] || '🌙'
}

function phaseLabel(name) {
  return String(name)
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function bar(value, length = 24) {
  const normalized = clamp(asNumber(value), 0, 1)
  const filled = Math.round(normalized * length)
  return `${'█'.repeat(filled)}${'░'.repeat(length - filled)}`
}

function altitudeBar(altitude, length = 24) {
  return bar((clamp(asNumber(altitude), -90, 90) + 90) / 180, length)
}

function compassLabel(azimuth) {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return directions[Math.round((((azimuth % 360) + 360) % 360) / 45) % 8]
}

function circularDistance(a, b) {
  const difference = Math.abs((((a - b) % 360) + 360) % 360)
  return Math.min(difference, 360 - difference)
}

function addDays(date, amount) {
  return new Date(date.getTime() + amount * 86400000)
}

function addHours(date, amount) {
  return new Date(date.getTime() + amount * 3600000)
}

function normalizedMoon(result) {
  return {
    position: {
      altitude: round(result.position.altitude, 8),
      azimuth: round(result.position.azimuth, 8),
      distance: round(result.position.distance, 4),
      angularDiameter: round(result.position.angularDiameter, 8),
      brightLimbAngle: round(result.position.brightLimbAngle, 8),
    },
    direction: {
      x: round(result.direction.x, 8),
      y: round(result.direction.y, 8),
      z: round(result.direction.z, 8),
    },
    phase: {
      age: round(result.phase.age, 8),
      illumination: round(result.phase.illumination, 8),
      illuminationPercent: result.phase.illuminationPercent,
      angle: round(result.phase.angle, 8),
      name: result.phase.name,
    },
    times: {
      rise: result.times.rise?.toISOString() ?? null,
      set: result.times.set?.toISOString() ?? null,
      alwaysUp: result.times.alwaysUp,
      neverUp: result.times.neverUp,
    },
    alignment: {
      angle: round(result.alignment.angle, 8),
      isNewMoon: result.alignment.isNewMoon,
      isFullMoon: result.alignment.isFullMoon,
    },
    tide: {
      type: result.tide.type,
      relativeStrength: round(result.tide.relativeStrength, 8),
    },
    isVisible: result.isVisible,
  }
}

export function run({ module, inputs }) {
  const date = utcDate(inputs.date, inputs.hour)
  const lat = asNumber(inputs.lat)
  const lng = asNumber(inputs.lng)
  const timezone = timezoneValue(inputs.timezone)
  const times = module.getMoonRiseSet(date, lat, lng)
  const selected = module.getMoonPosition(date, lat, lng)
  const status = times.alwaysUp ? 'Always above horizon' : times.neverUp ? 'Never above horizon' : 'Normal rise/set cycle'
  const html = `<div role="figure" aria-label="Moonrise and moonset timeline"><p><strong>${escapeHtml(status)}</strong></p><table><tbody><tr><th>Moonrise</th><td>${escapeHtml(formatTime(times.rise, timezone))}</td><th>Moonset</th><td>${escapeHtml(formatTime(times.set, timezone))}</td></tr><tr><th>Selected time</th><td>${escapeHtml(formatTime(date, timezone))}</td><th>Altitude then</th><td>${round(selected.altitude, 2)}°</td></tr></tbody></table><pre>00:00 ───── rise ${escapeHtml(formatTime(times.rise, timezone))} ───── set ${escapeHtml(formatTime(times.set, timezone))} ───── 24:00</pre></div>`
  return { html, rise: times.rise?.toISOString() ?? null, set: times.set?.toISOString() ?? null, alwaysUp: times.alwaysUp, neverUp: times.neverUp }
}
