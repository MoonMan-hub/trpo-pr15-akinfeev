<script setup>
defineProps({
  cities: { type: Array, required: true },
  selectedName: { type: String, default: '' }
})
const emit = defineEmits(['select'])
</script>

<template>
  <nav class="cities" aria-label="Выбор города">
    <h2>Города</h2>
    <ul>
      <li v-for="city in cities" :key="city.name">
        <button
          type="button"
          :class="{ on: city.name === selectedName }"
          :aria-pressed="city.name === selectedName"
          @click="emit('select', city)"
        >{{ city.name }}</button>
      </li>
    </ul>
  </nav>
</template>
