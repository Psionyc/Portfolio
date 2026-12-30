<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const { socials } = useAppConfig()
const platforms = [
  { name: 'Immunefi', key: 'immunefi', icon: '/immunefi.svg', label: 'Bug bounties & audit competitions' },
  { name: 'Sherlock', key: 'sherlock', icon: '/sherlock.svg', label: 'Smart contract audits' },
] as const
</script>

<template>
  <div class="platforms">
    <a
      v-for="p in platforms"
      :key="p.key"
      :class="['platform', p.key]"
      :href="socials[p.key]"
      target="_blank"
      rel="noopener noreferrer"
    >
      <ArrowUpRight
        class="external"
        :size="21"
      />
      <h3><span class="platform-icon"><img
        :src="p.icon"
        alt=""
        width="32"
        height="32"
      ></span>{{ p.name }}</h3>
      <p>{{ p.label }}</p>
    </a>
  </div>
  <NuxtLinkLocale
    to="/security"
    class="snapshot-link"
  >
    <SecurityImpact />
    <ArrowUpRight :size="20" />
  </NuxtLinkLocale>
</template>

<style scoped>
.snapshot-link { margin-top: 42px; border-top: 1px solid var(--line); display: flex; align-items: center; gap: 32px; padding-top: 32px; }
.snapshot-link svg { margin-left: auto; }
.snapshot-link:hover { color: var(--accent); }
@media(max-width: 740px) {
  .snapshot-link { margin: 0; padding: 26px 8px 0; gap: 10px; }
}
</style>
