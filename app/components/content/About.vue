<script setup lang="ts">
import { Download } from '@lucide/vue'
import stack from '../../../content/stack.json'

const { profile } = useAppConfig()
const icons = import.meta.glob<string>('../../assets/icons/*.svg', { eager: true, import: 'default' })
</script>

<template>
  <div class="wrap inner">
    <h1>About me</h1>
    <div class="columns">
      <div class="prose">
        <slot name="intro" />
        <a
          :href="profile.resume"
          class="button"
          download
        >{{ $t('global.cv') }} <Download :size="18" /></a>
      </div>
      <img
        class="about-image"
        :src="profile.picture"
        alt="Samuel Ige, also known as Psyone"
        width="450"
        height="450"
      >
    </div>
    <div class="columns block">
      <div>
        <h2>Experience</h2>
        <ExperienceList />
      </div>
      <div>
        <h2>Tools &amp; technologies</h2>
        <div class="stack">
          <a
            v-for="tool in stack.items"
            :key="tool.name"
            :href="tool.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              :src="icons['../../assets/icons/' + tool.icon.slice(7) + '.svg']"
              width="24"
              height="24"
              alt=""
            >{{ tool.name }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
