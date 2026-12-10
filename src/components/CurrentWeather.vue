<script setup>
import { computed } from 'vue'
import WeatherIcon from './WeatherIcon.vue'
import { describeCode, formatTemp } from '../weather.js'

const props = defineProps({
  cityName: { type: String, required: true },
  current: { type: Object, required: true },
  codes: { type: Object, required: true }
})
const info = computed(() => describeCode(props.current.code, props.codes))
</script>

<template>
  <section class="now" aria-labelledby="now-title">
    <h2 id="now-title">{{ cityName }}</h2>
    <p class="temp">{{ formatTemp(current.temperature) }}</p>
    <p class="cond"><WeatherIcon :name="info.icon" /><span>{{ info.text }}</span></p>
    <p class="wind">Ветер {{ current.wind }} км/ч</p>
  </section>
</template>
