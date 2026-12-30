<script setup lang="ts">
import { ArrowUpRight, CodeXml, MessagesSquare, ShieldCheck, PanelsTopLeft } from '@lucide/vue'

const services = [
  { name: 'Technical consultation', price: 35000, icon: MessagesSquare, detail: 'A one-hour architecture or security discussion with written next steps.' },
  { name: 'Business website', price: 200000, icon: PanelsTopLeft, detail: 'A responsive site with up to five pages, search metadata and deployment.' },
  { name: 'Full-stack application', price: 850000, icon: CodeXml, detail: 'An initial product release with a web interface, an API and a database.' },
  { name: 'Smart contract review', price: null, icon: ShieldCheck, detail: 'A scoped review with a written report, priorities and recommendations for your team.' },
]

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })
</script>

<template>
  <p>{{ $t('global.pricing') }}</p>
  <div class="services">
    <NuxtLinkLocale
      v-for="item in services"
      :key="item.name"
      :to="{ path: '/contact', query: { subject: item.name } }"
      class="service"
    >
      <component :is="item.icon" />
      <div><h3>{{ item.name }}</h3><p>{{ item.detail }}</p></div>
      <strong>{{ item.price ? $t('global.from') + ' ' + naira.format(item.price) : $t('global.request') }}</strong>
      <ArrowUpRight :size="18" />
    </NuxtLinkLocale>
  </div>
</template>
