<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

usePortfolioMotion()
const route = useRoute()
const { seo, profile, socials } = useAppConfig()
const { localeProperties } = useI18n()
const slug = route.params.slug
const path = '/' + (Array.isArray(slug) ? slug.join('/') : slug || '')
const article = path.startsWith('/articles/')
const { data: page } = await useAsyncData('content:' + path, () =>
  queryCollection('pages').path(path).first(),
)

if (!page.value)
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })

const canonical = seo.url + route.path
const title = path === '/' ? page.value.title : page.value.title + ' | Psyone'
const image = seo.url + (page.value.image || '/og.png')
const person = {
  '@id': seo.url + '/#samuel-ige',
  '@type': 'Person',
  'name': profile.name,
  'alternateName': profile.handle,
  'jobTitle': profile.job,
  'url': seo.url,
  'image': seo.url + profile.picture,
  'email': 'mailto:' + profile.email,
  'address': { '@type': 'PostalAddress', 'addressCountry': 'NG' },
  'sameAs': Object.values(socials),
  'subjectOf': { '@type': 'DigitalDocument', 'url': seo.url + profile.resume, 'name': 'Samuel Ige CV' },
  'knowsAbout': ['Cybersecurity', 'Smart contract security', 'DeFi', 'Bug bounties', 'Full-stack development', 'Web3'],
}

useSeoMeta({
  title,
  description: page.value.description,
  ogTitle: title,
  ogDescription: page.value.description,
  ogSiteName: 'Psyone',
  ogUrl: canonical,
  ogType: article ? 'article' : 'website',
  ogImage: image,
  ogImageAlt: article ? page.value.title : 'Samuel Ige, security researcher and full-stack engineer in Nigeria',
  author: article ? undefined : profile.name,
  ogLocale: localeProperties.value.language?.replace('-', '_'),
  twitterCard: 'summary_large_image',
  twitterImage: image,
  twitterCreator: '@Ione_xy',
})
useHead({
  link: [
    { rel: 'canonical', href: canonical },
    { rel: 'alternate', hreflang: 'en-NG', href: seo.url + path },
    { rel: 'alternate', hreflang: 'en-US', href: seo.url + '/en' + (path === '/' ? '' : path) },
    { rel: 'alternate', hreflang: 'x-default', href: seo.url + path },
  ],
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': path === '/' ? 'ProfilePage' : article ? 'Article' : 'WebPage',
      'url': canonical,
      'name': title,
      'description': page.value.description,
      'inLanguage': localeProperties.value.language,
      'image': image,
      ...(path === '/' ? { mainEntity: person } : { publisher: person }),
    }),
  }],
})
</script>

<template>
  <div v-if="page">
    <article
      v-if="article"
      class="wrap inner prose"
    >
      <NuxtLinkLocale
        to="/writing"
        class="minor-link"
      >
        <ArrowLeft :size="16" /> {{ $t('writing.back_link') }}
      </NuxtLinkLocale>
      <h1>{{ page.title }}</h1>
      <div class="meta">
        {{ page.date }} · {{ page.readingTime }} {{ $t('writing.readingTime') }}
      </div>
      <ContentRenderer :value="page" />
    </article>
    <ContentRenderer
      v-else
      :value="page"
    />
  </div>
</template>
