import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildForecastUrl, normalizeForecast, ForecastError } from '../src/forecast.js'

// npm test запускается из корня проекта
const readJson = name => JSON.parse(readFileSync(resolve(process.cwd(), 'public/dataset', name), 'utf8'))
const city = { name: 'Москва', latitude: 55.7558, longitude: 37.6176, timezone: 'Europe/Moscow' }

describe('buildForecastUrl', () => {
  it('собирает параметры из города и api_fields.json', () => {
    const url = buildForecastUrl(city, readJson('api_fields.json'))
    expect(url.origin + url.pathname).toBe('https://api.open-meteo.com/v1/forecast')
    expect(url.searchParams.get('latitude')).toBe('55.7558')
    expect(url.searchParams.get('longitude')).toBe('37.6176')
    expect(url.searchParams.get('current')).toBe('temperature_2m,weather_code,wind_speed_10m')
    expect(url.searchParams.get('daily')).toBe('weather_code,temperature_2m_max,temperature_2m_min')
    expect(url.searchParams.get('timezone')).toBe('Europe/Moscow')
  })
})

describe('normalizeForecast', () => {
  it('приводит mock_forecast.json к структуре для компонентов', () => {
    const result = normalizeForecast(readJson('mock_forecast.json'))
    expect(result.current).toEqual({ temperature: 12.4, code: 3, wind: 4.8 })
    expect(result.days).toHaveLength(3)
    expect(result.days[1]).toEqual({ date: '2026-09-17', max: 16, min: 8, code: 61 })
  })
  it('бросает ForecastError format, если нет current или daily', () => {
    expect(() => normalizeForecast({})).toThrow(ForecastError)
    expect(() => normalizeForecast(null)).toThrow(/структуру/)
  })
  it('бросает ошибку, если массивы daily разной длины', () => {
    const raw = readJson('mock_forecast.json')
    raw.daily.temperature_2m_min.pop()
    expect(() => normalizeForecast(raw)).toThrow(ForecastError)
  })
})
