<script setup>
import { computed } from 'vue'

const props = defineProps({
  loading: Boolean,
  disabled: Boolean,
  updatedAt: { type: Date, default: null },
  mode: { type: String, required: true }
})
const emit = defineEmits(['reload', 'update:mode'])

const updatedText = computed(() => props.updatedAt
  ? `Обновлено в ${props.updatedAt.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`
  : 'Данные ещё не загружены')
</script>

<template>
  <div class="bar">
    <p class="updated" aria-live="polite">{{ updatedText }} · {{ mode === 'demo' ? 'демо-данные' : 'Open-Meteo' }}</p>
    <div class="modes" role="group" aria-label="Источник данных">
      <button type="button" :class="{ on: mode === 'online' }" :aria-pressed="mode === 'online'" @click="emit('update:mode', 'online')">Онлайн</button>
      <button type="button" :class="{ on: mode === 'demo' }" :aria-pressed="mode === 'demo'" @click="emit('update:mode', 'demo')">Демо</button>
    </div>
    <button type="button" class="reload" :disabled="loading || disabled" @click="emit('reload')">Обновить</button>
  </div>
</template>
