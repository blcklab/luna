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
  const lat = asNumber(inputs.lat)
  const lng = asNumber(inputs.lng)
  const date = utcDate(inputs.date, inputs.hour)
  const timezone = timezoneValue(inputs.timezone)
  const result = module.getMoon({ lat, lng, date })
  const icon = phaseIcon(result.phase.name)
  const visibleLabel = result.isVisible ? 'ABOVE HORIZON' : 'BELOW HORIZON'
  const visibilityColor = result.isVisible ? '#166534' : '#64748b'
  const tideColor = result.tide.type === 'spring' ? '#7c3aed' : result.tide.type === 'neap' ? '#0369a1' : '#475569'

  const html = `
    <div role="figure" aria-label="Luna lunar dashboard">
      <p style="text-align:center"><strong>${icon} ${escapeHtml(phaseLabel(result.phase.name))}</strong></p>
      <p style="text-align:center"><small>${escapeHtml(formatDate(date, timezone))} · ${lat.toFixed(4)}, ${lng.toFixed(4)}</small></p>
      <pre aria-label="Moon illumination and altitude">Illumination ${escapeHtml(bar(result.phase.illumination))} ${result.phase.illuminationPercent}%\nAltitude     ${escapeHtml(altitudeBar(result.position.altitude))} ${round(result.position.altitude)}°</pre>
      <table>
        <tbody>
          <tr><th>Visibility</th><td><mark style="color:#ffffff;background-color:${visibilityColor};font-weight:bold">${visibleLabel}</mark></td><th>Azimuth</th><td>${round(result.position.azimuth)}° ${compassLabel(result.position.azimuth)}</td></tr>
          <tr><th>Moonrise</th><td>${escapeHtml(formatTime(result.times.rise, timezone))}</td><th>Moonset</th><td>${escapeHtml(formatTime(result.times.set, timezone))}</td></tr>
          <tr><th>Distance</th><td>${Math.round(result.position.distance).toLocaleString('en-US')} km</td><th>Angular size</th><td>${round(result.position.angularDiameter, 4)}°</td></tr>
          <tr><th>Age</th><td>${round(result.phase.age, 2)} days</td><th>Alignment</th><td>${round(result.alignment.angle, 2)}°</td></tr>
          <tr><th>Tide</th><td><mark style="color:#ffffff;background-color:${tideColor};font-weight:bold">${escapeHtml(result.tide.type.toUpperCase())}</mark></td><th>Strength</th><td>${round(result.tide.relativeStrength, 3)}</td></tr>
        </tbody>
      </table>
    </div>`

  return { html, input: { lat, lng, date: date.toISOString(), timezone }, state: normalizedMoon(result) }
}
