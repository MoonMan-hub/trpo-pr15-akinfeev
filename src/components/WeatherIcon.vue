<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'clear'">
      <circle cx="24" cy="24" r="8" />
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" />
    </template>
    <template v-else-if="name === 'partly'">
      <circle cx="17" cy="16" r="6" />
      <path d="M17 4v3M5 16h3M8 7l2 2M26 7l-2 2M16 40h18a8 8 0 0 0 0-16 10 10 0 0 0-19-2 7 7 0 0 0 1 18z" />
    </template>
    <path v-else-if="name === 'cloud'" d="M14 38h20a8 8 0 0 0 0-16 11 11 0 0 0-21-3 8 8 0 0 0 1 19z" />
    <template v-else>
      <path d="M14 32h20a8 8 0 0 0 0-16 11 11 0 0 0-21-3 8 8 0 0 0 1 19z" />
      <path d="M17 38l-2 5M25 38l-2 5M33 38l-2 5" />
    </template>
  </svg>
</template>
