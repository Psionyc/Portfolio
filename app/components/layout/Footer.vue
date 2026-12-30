<script setup lang="ts">
import { ArrowUp, ArrowUpRight } from '@lucide/vue'

const { socials, profile } = useAppConfig()
const links = { Immunefi: socials.immunefi, Sherlock: socials.sherlock, GitHub: socials.github, LinkedIn: socials.linkedin, X: socials.x }
const route = useRoute()
</script>

<template>
  <footer>
    <div class="wrap">
      <div
        v-if="!route.path.endsWith('/contact')"
        class="end"
      >
        <h2>Have a project in mind?</h2>
        <NuxtLinkLocale
          to="/contact"
          class="button primary"
        >
          {{ $t('navigation.contact') }} <ArrowUpRight :size="18" />
        </NuxtLinkLocale>
      </div>
      <div class="footlinks">
        <a
          v-for="(url, name) in links"
          :key="name"
          :href="url"
          rel="noopener noreferrer"
          target="_blank"
        >{{ name }}</a>
        <a :href="'mailto:' + profile.email">{{ profile.email }}</a>
        <NuxtLinkLocale to="/writing">
          {{ $t('navigation.writing') }}
        </NuxtLinkLocale>
        <a
          href="#main"
          class="top"
          aria-label="Back to top"
        ><ArrowUp :size="20" /></a>
      </div>
      <div class="legal">
        <span>© {{ new Date().getFullYear() }} Samuel Ige</span>
        <NuxtLinkLocale to="/terms-and-conditions">
          {{ $t('global.terms') }}
        </NuxtLinkLocale>
        <NuxtLinkLocale to="/privacy-policy">
          {{ $t('global.privacy') }}
        </NuxtLinkLocale>
        <NuxtLinkLocale to="/refund-policy">
          {{ $t('global.refund') }}
        </NuxtLinkLocale>
      </div>
    </div>
  </footer>
</template>
