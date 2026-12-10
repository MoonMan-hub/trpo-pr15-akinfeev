import { ref, onMounted } from 'vue'
import { loadCities, loadJson } from '../api.js'

// Справочники из dataset: города, подписи weather_code и список полей API
export function useReference() {
  const cities = ref([])
  const codes = ref({})
  const fields = ref({ current: [], daily: [] })
  const error = ref('')

  onMounted(async () => {
    try {
      const [c, w, f] = await Promise.all([loadCities(), loadJson('weather_codes.json'), loadJson('api_fields.json')])
      cities.value = c
      codes.value = w
      fields.value = f
    } catch (e) {
      error.value = e.message
    }
  })

  return { cities, codes, fields, error }
}
