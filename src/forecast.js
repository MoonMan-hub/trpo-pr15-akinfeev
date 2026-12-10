// Чистая логика работы с ответом Open-Meteo: без fetch и без Vue, поэтому легко тестируется
export class ForecastError extends Error {
  constructor(kind, message) {
    super(message)
    this.kind = kind // network | http | format
  }
}

export function buildForecastUrl(city, fields, days = 5) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', city.latitude)
  url.searchParams.set('longitude', city.longitude)
  url.searchParams.set('current', fields.current.join(','))
  url.searchParams.set('daily', fields.daily.join(','))
  url.searchParams.set('timezone', city.timezone)
  url.searchParams.set('forecast_days', days)
  return url
}

const badFormat = () => new ForecastError('format', 'Ответ сервера имеет неожиданную структуру. Попробуйте позже или включите демо-режим.')

// Приводит ответ к структуре, удобной компонентам; при отличии структуры бросает ForecastError
export function normalizeForecast(raw) {
  const current = raw?.current
  const daily = raw?.daily
  if (!current || !daily) throw badFormat()
  if ([current.temperature_2m, current.weather_code, current.wind_speed_10m].some(v => typeof v !== 'number')) throw badFormat()
  const keys = ['time', 'temperature_2m_max', 'temperature_2m_min', 'weather_code']
  if (keys.some(key => !Array.isArray(daily[key]))) throw badFormat()
  const count = daily.time.length
  if (!count || keys.some(key => daily[key].length !== count)) throw badFormat()
  return {
    current: { temperature: current.temperature_2m, code: current.weather_code, wind: current.wind_speed_10m },
    days: daily.time.map((date, i) => ({
      date, max: daily.temperature_2m_max[i], min: daily.temperature_2m_min[i], code: daily.weather_code[i]
    }))
  }
}
