<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const { socials } = useAppConfig()
const platforms = [
  { name: 'Immunefi', key: 'immunefi', icon: '/immunefi.svg', label: 'Bug bounties & audit competitions', stats: [['6', 'Bounty reports'], ['14', 'Audit reports'], ['6', 'Critical']] },
  { name: 'Sherlock', key: 'sherlock', icon: '/sherlock.svg', label: 'Smart contract audit contests', stats: [['2', 'Paid contests'], ['#17', 'Metric'], ['#47', 'Tare']] },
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
      <dl>
        <div
          v-for="[value, metric] in p.stats"
          :key="metric"
        >
          <dt>{{ metric }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
    </a>
  </div>
</template>
