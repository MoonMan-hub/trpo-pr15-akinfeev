import { ref, watch } from 'vue'
import { fetchForecast, loadMockForecast } from '../api.js'
import { normalizeForecast } from '../forecast.js'

// city, mode и fields это ref из App. mode: 'online' или 'demo' (mock_forecast.json).
export function useWeather({ city, mode, fields }) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref('')
  const updatedAt = ref(null)
  let controller = null
  let inFlightKey = ''

  async function load() {
    if (!city.value) {
      data.value = null
      error.value = ''
      return
    }
    const key = `${mode.value}:${city.value.name}`
    if (loading.value && key === inFlightKey) return // та же операция уже выполняется
    controller?.abort() // ответ на устаревший запрос нам не нужен
    controller = new AbortController()
    const { signal } = controller
    inFlightKey = key
    loading.value = true
    error.value = ''
    try {
      const raw = mode.value === 'demo'
        ? await loadMockForecast()
        : await fetchForecast(city.value, fields.value, signal)
      if (signal.aborted) return
      data.value = normalizeForecast(raw)
      updatedAt.value = new Date()
    } catch (e) {
      if (signal.aborted) return
      data.value = null
      error.value = e.kind ? e.message : 'Не удалось получить прогноз. Попробуйте ещё раз.'
    } finally {
      if (!signal.aborted) loading.value = false
    }
  }

  watch([city, mode], load)

  return { data, loading, error, updatedAt, load }
}
