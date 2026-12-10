import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import { fetchForecast, loadMockForecast } from '../src/api.js'
import { ForecastError } from '../src/forecast.js'
import { useWeather } from '../src/composables/useWeather.js'

vi.mock('../src/api.js', () => ({ fetchForecast: vi.fn(), loadMockForecast: vi.fn() }))

const city = { name: 'Москва', latitude: 55.7, longitude: 37.6, timezone: 'Europe/Moscow' }
const raw = {
  current: { temperature_2m: 10, weather_code: 3, wind_speed_10m: 2 },
  daily: { time: ['2026-09-16'], temperature_2m_max: [12], temperature_2m_min: [5], weather_code: [3] }
}
const setup = (mode = 'demo', selected = city) =>
  useWeather({ city: ref(selected), mode: ref(mode), fields: ref({ current: [], daily: [] }) })

beforeEach(() => vi.resetAllMocks())

describe('useWeather', () => {
  it('без выбранного города ничего не запрашивает', async () => {
    const state = setup('online', null)
    await state.load()
    expect(fetchForecast).not.toHaveBeenCalled()
    expect(state.data.value).toBeNull()
    expect(state.error.value).toBe('')
  })
  it('в демо-режиме берёт данные из mock и сохраняет время обновления', async () => {
    loadMockForecast.mockResolvedValue(raw)
    const state = setup('demo')
    await state.load()
    expect(state.data.value.current.temperature).toBe(10)
    expect(state.updatedAt.value).toBeInstanceOf(Date)
    expect(state.loading.value).toBe(false)
  })
  it('показывает сообщение сетевой ошибки', async () => {
    fetchForecast.mockRejectedValue(new ForecastError('network', 'Нет связи с Open-Meteo.'))
    const state = setup('online')
    await state.load()
    expect(state.error.value).toBe('Нет связи с Open-Meteo.')
    expect(state.data.value).toBeNull()
  })
  it('переходит в error при некорректном ответе, а не падает', async () => {
    loadMockForecast.mockResolvedValue({ current: {} })
    const state = setup('demo')
    await state.load()
    expect(state.error.value).toMatch(/структуру/)
  })
  it('не запускает ту же операцию повторно, пока она выполняется', async () => {
    let finish
    loadMockForecast.mockReturnValue(new Promise(resolve => { finish = resolve }))
    const state = setup('demo')
    const first = state.load()
    await state.load()
    expect(loadMockForecast).toHaveBeenCalledTimes(1)
    finish(raw)
    await first
    expect(state.data.value).not.toBeNull()
  })
})
