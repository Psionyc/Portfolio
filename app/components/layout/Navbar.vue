<script setup lang="ts">
import { ArrowUpRight, Check, ChevronDown, Menu, X } from '@lucide/vue'

const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales } = useI18n()
const menu = ref(false)
const picker = ref(false)
const header = ref<HTMLElement>()
const menuButton = ref<HTMLButtonElement>()
const navigation = ref<HTMLElement>()
const nav = ['home', 'security', 'works', 'about', 'pricing'] as const
const current = ref('home')
const landing = computed(() => localePath('/'))
const onHome = computed(() => route.path === landing.value)

function close() {
  menu.value = false
  picker.value = false
}
function toggleMenu(event: MouseEvent) {
  picker.value = false
  menu.value = !menu.value
  if (menu.value && event.detail === 0)
    nextTick(() => navigation.value?.querySelector('a')?.focus())
}

function dismiss() {
  if (menu.value)
    menuButton.value?.focus()
  close()
}

function outside(event: Event) {
  // Use the original event path even when Vue swaps the menu icon.
  if (header.value && !event.composedPath().includes(header.value))
    close()
}
function track() {
  current.value = onHome.value
    ? nav.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 180).pop() || 'home'
    : route.path.split('/').pop() || 'home'
}
watch(() => route.fullPath, () => {
  close()
  nextTick(track)
})
onMounted(() => {
  track()
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('focusin', outside)
  window.addEventListener('scroll', track, { passive: true })
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside, true)
  document.removeEventListener('focusin', outside)
  window.removeEventListener('scroll', track)
})
</script>

<template>
  <header
    ref="header"
    class="mast"
    @keydown.esc="dismiss"
  >
    <div class="wrap bar">
      <NuxtLinkLocale
        to="/"
        class="brand"
        aria-label="PSYONE home"
        @click="close"
      >
        <img
          src="/mark.svg"
          alt=""
          width="34"
          height="36"
        >PSYONE
      </NuxtLinkLocale>
      <nav
        id="navigation"
        ref="navigation"
        aria-label="Main"
        :class="{ active: menu }"
      >
        <a
          v-for="id in nav"
          :key="id"
          :href="landing + '#' + id"
          :aria-current="current === id ? 'location' : undefined"
          @click="close"
        >
          {{ $t('navigation.' + id) }}
        </a>
      </nav>
      <div class="tools">
        <div class="locale">
          <button
            type="button"
            aria-label="Choose language"
            :aria-expanded="picker"
            aria-controls="languages"
            @click="picker = !picker; menu = false"
          >
            <span :class="['flag', locale]" />{{ locale.toUpperCase() }} <ChevronDown :size="14" />
          </button>
          <div
            v-show="picker"
            id="languages"
          >
            <a
              v-for="lang in locales"
              :key="lang.code"
              :href="switchLocalePath(lang.code)"
              :lang="lang.language"
              @click="close"
            >
              {{ lang.name }} <Check
                v-if="lang.code === locale"
                :size="15"
              />
            </a>
          </div>
        </div>
        <NuxtLinkLocale
          to="/contact"
          class="button talk"
          @click="close"
        >
          {{ $t('navigation.contact') }} <ArrowUpRight :size="17" />
        </NuxtLinkLocale>
        <button
          ref="menuButton"
          type="button"
          class="menu"
          aria-controls="navigation"
          :aria-expanded="menu"
          aria-label="Toggle navigation"
          @click="toggleMenu"
        >
          <X
            v-if="menu"
            aria-hidden="true"
          /><Menu
            v-else
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </header>
</template>
