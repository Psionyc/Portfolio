<script setup lang="ts">
useState('contact-enabled', () => {
  if (import.meta.server) {
    const config = useRuntimeConfig()
    return Boolean(config.privateResendApiKey && config.privateEmail)
  }
  return false
})

const { localeProperties } = useI18n()
useHead(() => ({ htmlAttrs: { lang: localeProperties.value.language } }))
</script>

<template>
  <a
    class="skip"
    href="#main"
  >Skip to content</a>
  <LayoutNavbar />
  <main id="main">
    <NuxtPage :page-key="route => route.path" />
  </main>
  <LayoutFooter />
</template>
