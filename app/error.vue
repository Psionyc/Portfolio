<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
useHead({ title: 'Psyone | Page unavailable', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main class="wrap inner">
    <img
      src="/mark.svg"
      width="56"
      height="56"
      alt="Psyone"
    >
    <h1>{{ error.statusCode === 404 ? 'Page not found' : 'Page unavailable' }}</h1>
    <a
      href="/"
      class="button primary"
    >Back to the portfolio</a>
  </main>
</template>
