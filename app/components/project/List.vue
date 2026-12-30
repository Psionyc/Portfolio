<script setup lang="ts">
import { ArrowUpRight, Expand, X } from '@lucide/vue'

defineProps<{ featured?: boolean }>()

interface Project {
  image: string
  name: string
  link?: string
  release?: string
  category?: string
  priority?: number
  summary: string
  archived?: boolean
}
const projects = Object.values(import.meta.glob<Project>('../../../content/en/projects/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => (a.priority ?? 100) - (b.priority ?? 100))
const preview = ref<HTMLDialogElement>()
const selected = ref<Project>()

function open(item: Project) {
  selected.value = item
  preview.value?.showModal()
}
</script>

<template>
  <div class="projects">
    <article
      v-for="item in featured ? projects.slice(0, 3) : projects"
      :key="item.name"
      class="project"
    >
      <button
        class="preview"
        :aria-label="'Preview ' + item.name"
        @click="open(item)"
      >
        <img
          :src="item.image"
          :alt="item.name + ' homepage'"
          loading="lazy"
        >
        <Expand :size="18" />
      </button>
      <h3>
        <button
          v-if="item.archived || !item.link"
          @click="open(item)"
        >
          {{ item.name }} <Expand :size="16" />
        </button>
        <a
          v-else
          :href="item.link"
          target="_blank"
          rel="noopener noreferrer"
        >{{ item.name }} <ArrowUpRight :size="18" /></a>
        <span class="meta">{{ item.category || item.release }}</span>
      </h3>
      <p>{{ item.summary }}</p>
    </article>
    <dialog
      ref="preview"
      class="lightbox"
      aria-labelledby="preview-title"
      @click.self="preview?.close()"
    >
      <div v-if="selected">
        <div class="heading">
          <h3 id="preview-title">
            {{ selected.name }}
          </h3>
          <button
            aria-label="Close preview"
            autofocus
            @click="preview?.close()"
          >
            <X />
          </button>
        </div>
        <img
          :src="selected.image"
          :alt="selected.name + ' website preview'"
        >
        <p>{{ selected.summary }}</p>
        <a
          v-if="selected.link && !selected.archived"
          class="minor-link"
          :href="selected.link"
          target="_blank"
          rel="noopener noreferrer"
        >Visit site <ArrowUpRight :size="16" /></a>
      </div>
    </dialog>
  </div>
</template>
