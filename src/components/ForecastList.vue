<script setup>
import { computed } from 'vue'
import WeatherIcon from './WeatherIcon.vue'
import { describeCode, formatDay, formatTemp } from '../weather.js'

const props = defineProps({
  days: { type: Array, required: true },
  codes: { type: Object, required: true }
})

// Шкала общая для всех дней: по ней видно, как сдвигается диапазон температур
const scale = computed(() => {
  const low = Math.min(...props.days.map(d => d.min))
  const span = Math.max(...props.days.map(d => d.max)) - low || 1
  return { low, span }
})
const barStyle = day => ({
  left: `${((day.min - scale.value.low) / scale.value.span) * 100}%`,
  width: `${Math.max(((day.max - day.min) / scale.value.span) * 100, 4)}%`
})
</script>

<template>
  <section class="forecast" aria-labelledby="forecast-title">
    <h2 id="forecast-title">Прогноз</h2>
    <ul>
      <li v-for="day in days" :key="day.date">
        <span class="day">{{ formatDay(day.date) }}</span>
        <span class="what"><WeatherIcon :name="describeCode(day.code, codes).icon" />{{ describeCode(day.code, codes).text }}</span>
        <span class="t">{{ formatTemp(day.min) }}</span>
        <span class="track" aria-hidden="true"><span class="fill" :style="barStyle(day)"></span></span>
        <span class="t">{{ formatTemp(day.max) }}</span>
      </li>
    </ul>
  </section>
</template>
