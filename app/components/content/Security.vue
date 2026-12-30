<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const contests = [
  { name: 'Plether', platform: 'Immunefi', rank: '10', url: 'https://immunefi.com/audit-competition/plether' },
  { name: 'ENS', platform: 'Immunefi', rank: '26', url: 'https://immunefi.com/audit-competition/audit-competition-ens' },
  { name: 'Metric', platform: 'Sherlock', rank: '17', url: 'https://audits.sherlock.xyz/contests/1279' },
  { name: 'Tare', platform: 'Sherlock', rank: '47', url: 'https://audits.sherlock.xyz/contests/1234' },
  { name: 'XRPL Lending Protocol', platform: 'Immunefi', rank: '40', url: 'https://immunefi.com/audit-competition/xrpl-ripple-attackathon' },
]
</script>

<template>
  <div class="wrap inner">
    <h1>Security research</h1>
    <p class="lede">
      I research smart contract security as Psyone. I work on bug bounty programmes and competitive audits, with a focus on how DeFi protocols handle balances, permissions and transfers.
    </p>
    <SecurityProfiles />
    <div class="record">
      <h2>Immunefi reports</h2>
      <p>My Immunefi profile lists six bug bounty reports, including one critical and one high. In audit competitions it lists fourteen reports, including five critical and three high. The critical count above spans both categories.</p>
      <h2>Competition results</h2>
      <p>These placements come from my public Sherlock profile. Sherlock also displays competitions from Immunefi, so I’ve kept each result with its original platform.</p>
      <a
        v-for="row in contests"
        :key="row.name"
        :href="row.url"
        class="record-row"
        target="_blank"
        rel="noopener noreferrer"
      >
        <strong>{{ row.name }}</strong><span>{{ row.platform }}</span>
        <span>{{ row.rank ? '#' + row.rank : 'Participant' }}</span><ArrowUpRight :size="18" />
      </a>
      <p class="note">
        Profile snapshot from December 2026. Open either profile for current results. Private reports remain confidential.
      </p>
    </div>
  </div>
</template>
