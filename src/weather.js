// Преобразование weather_code в подпись (по weather_codes.json) и тип значка.
// Единственное место с этой логикой: компоненты получают готовый результат.
export function iconFor(code) {
  if (code <= 1) return 'clear'
  if (code === 2) return 'partly'
  if (code === 3 || (code >= 45 && code <= 48)) return 'cloud'
  return 'rain'
}

export function describeCode(code, table) {
  return { text: table[String(code)] ?? `Код погоды ${code}`, icon: iconFor(code) }
}

export function formatTemp(value) {
  return `${Math.round(value)}°`.replace('-', '−')
}

export function formatDay(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' })
}
