import { parseCsv } from './utils.js'
import { ForecastError, buildForecastUrl } from './forecast.js'

const base = import.meta.env.BASE_URL + 'dataset/'

async function get(name) {
  const response = await fetch(base + name)
  if (!response.ok) throw new Error(`Не удалось загрузить ${name} (код ${response.status})`)
  return response
}

export async function loadJson(name) {
  const response = await get(name)
  try {
    return await response.json()
  } catch {
    throw new Error(`Файл ${name} не удалось прочитать как JSON`)
  }
}

// Координаты городов берутся только из cities.csv
export async function loadCities() {
  const rows = parseCsv(await (await get('cities.csv')).text())
  return rows.map(([name, latitude, longitude, timezone]) => ({
    name, latitude: Number(latitude), longitude: Number(longitude), timezone
  }))
}

export function loadMockForecast() {
  return loadJson('mock_forecast.json')
}

// Реальный запрос: сначала response.ok, и только потом разбор JSON
export async function fetchForecast(city, fields, signal) {
  let response
  try {
    response = await fetch(buildForecastUrl(city, fields), { signal })
  } catch (e) {
    if (e.name === 'AbortError') throw e
    throw new ForecastError('network', 'Нет связи с Open-Meteo. Проверьте интернет или включите демо-режим.')
  }
  if (!response.ok) throw new ForecastError('http', `Сервер Open-Meteo ответил ошибкой HTTP ${response.status}.`)
  try {
    return await response.json()
  } catch {
    throw new ForecastError('format', 'Ответ сервера не удалось прочитать как JSON.')
  }
}
