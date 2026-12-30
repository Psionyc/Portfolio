<script setup lang="ts">
const { data: articles } = await useAsyncData('articles', () =>
  queryCollection('pages').where('path', 'LIKE', '/articles/%').select('path', 'title', 'image', 'readingTime').all(),
)
</script>

<template>
  <div class="wrap inner">
    <h1>{{ $t('writing.title') }}</h1>
    <div class="projects">
      <NuxtLinkLocale
        v-for="article in articles"
        :key="article.path"
        :to="article.path"
        class="project"
      >
        <img
          :src="article.image"
          alt=""
          loading="lazy"
        >
        <h3>{{ article.title }}</h3>
        <p>{{ article.readingTime }} {{ $t('writing.readingTime') }}</p>
      </NuxtLinkLocale>
    </div>
  </div>
</template>
