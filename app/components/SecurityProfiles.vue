<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { immunefi, sherlock } from '~/utils/security-record'

const { socials } = useAppConfig()
const platforms = [
  {
    name: 'Immunefi',
    key: 'immunefi',
    icon: '/immunefi.svg',
    label: 'Bug bounties & audit competitions',
    stats: [
      [immunefi.bounties.total, 'Bounty reports'],
      [immunefi.audits.total, 'Audit reports'],
      [immunefi.bounties.critical + immunefi.audits.critical, 'Critical'],
    ],
  },
  {
    name: 'Sherlock',
    key: 'sherlock',
    icon: '/sherlock.svg',
    label: 'Smart contract audit contests',
    stats: [
      [sherlock.length, 'Paid contests'],
      ...sherlock.map(item => ['#' + item.rank, item.name] as const),
    ],
  },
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
