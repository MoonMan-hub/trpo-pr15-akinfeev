import { parseCsv } from './utils.js'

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
