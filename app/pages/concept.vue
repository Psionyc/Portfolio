<script setup lang="ts">
// Keep the shared preview link working now that this design is the homepage.
const localePath = useLocalePath()
await navigateTo(localePath('/'), { redirectCode: 301, replace: true })
</script>

<template>
  <div />
</template>
