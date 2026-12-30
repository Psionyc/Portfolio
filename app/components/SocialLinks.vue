<script setup lang="ts">
import { Check, Copy, Mail } from '@lucide/vue'

const { socials, profile } = useAppConfig()
const copied = ref(false)
const networks = { github: 'GitHub', linkedin: 'LinkedIn', x: 'X' }
let timer: ReturnType<typeof setTimeout>

async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => copied.value = false, 2500)
  }
  catch {
    window.location.href = 'mailto:' + profile.email
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="socials">
    <a
      v-for="(name, key) in networks"
      :key="key"
      :href="socials[key]"
      :aria-label="name"
      :title="name"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span :class="['social', key]" />
    </a>
    <span class="break" />
    <a
      class="email"
      :href="'mailto:' + profile.email"
    ><Mail :size="18" />{{ profile.email }}</a>
    <button
      class="copy"
      :aria-label="$t('global.email')"
      :title="$t('global.email')"
      @click="copy"
    >
      <Check
        v-if="copied"
        :size="16"
      />
      <Copy
        v-else
        :size="15"
      />
      <span
        role="status"
        class="sr"
      >{{ copied ? $t('global.copied') : '' }}</span>
    </button>
  </div>
</template>
