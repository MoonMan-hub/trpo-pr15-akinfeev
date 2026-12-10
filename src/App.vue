<script setup>
import { ref } from 'vue'
import CitySelector from './components/CitySelector.vue'
import CurrentWeather from './components/CurrentWeather.vue'
import ForecastList from './components/ForecastList.vue'
import RefreshBar from './components/RefreshBar.vue'
import { useReference } from './composables/useReference.js'
import { useWeather } from './composables/useWeather.js'

const { cities, codes, fields, error: referenceError } = useReference()
const city = ref(null)
const mode = ref('online')
const { data, loading, error, updatedAt, load } = useWeather({ city, mode, fields })
</script>

<template>
  <div class="page">
    <header class="top">
      <h1>Метеосводка</h1>
      <p>Данные Open-Meteo. Города и подписи погоды из dataset.</p>
    </header>
    <p v-if="referenceError" class="state error" role="alert">{{ referenceError }}</p>
    <div v-else class="grid">
      <CitySelector :cities="cities" :selected-name="city?.name ?? ''" @select="city = $event" />
      <main>
        <RefreshBar v-model:mode="mode" :loading="loading" :disabled="!city" :updated-at="updatedAt" @reload="load" />
        <p v-if="loading" class="state" role="status">Загружаем прогноз…</p>
        <p v-else-if="error" class="state error" role="alert">{{ error }}</p>
        <template v-else-if="data">
          <CurrentWeather :city-name="city.name" :current="data.current" :codes="codes" />
          <ForecastList :days="data.days" :codes="codes" />
        </template>
        <p v-else class="state">Выберите город в списке слева.</p>
      </main>
    </div>
  </div>
</template>
