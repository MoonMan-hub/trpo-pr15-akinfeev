<script setup>
import { ref } from 'vue'
import CitySelector from './components/CitySelector.vue'
import { useReference } from './composables/useReference.js'

const { cities, error } = useReference()
const city = ref(null)
</script>

<template>
  <div class="page">
    <h1>Метеосводка</h1>
    <p v-if="error" class="state error" role="alert">{{ error }}</p>
    <CitySelector v-else :cities="cities" :selected-name="city?.name ?? ''" @select="city = $event" />
    <p v-if="city">{{ city.name }}: {{ city.latitude }}, {{ city.longitude }}</p>
  </div>
</template>
