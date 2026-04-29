<script setup lang="ts">
const localePath = useLocalePath()

const legalLinks = [
  {
    key: 'terms_and_conditions',
    to: '/terms-and-conditions',
  },
  {
    key: 'refund_policy',
    to: '/refund-policy',
  },
  {
    key: 'privacy_policy',
    to: '/privacy-policy',
  },
]
</script>

<template>
  <div class="mt-6 pb-20">
    <Divider />
    <footer class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6">
      <Logo :size="8" />
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
        <NuxtLink
          v-for="link in legalLinks"
          :key="link.key"
          :to="localePath(link.to)"
          class="transition-colors duration-200 hover:text-white"
        >
          {{ $t(`global.${link.key}`) }}
        </NuxtLink>
      </div>
      <span class="text-center text-sm text-muted">
        © {{ new Date().getFullYear() }}, <ULink to="/">Psyone.dev</ULink> - {{ $t("global.all_rights_reserved") }}.
      </span>
    </footer>
  </div>
</template>
