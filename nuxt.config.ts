const bun = !!process.versions.bun

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n', '@nuxt/content'],
  devtools: { enabled: false },
  app: {
    head: {
      meta: [{ name: 'theme-color', content: '#080b10' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
  css: [
    '@fontsource-variable/geist/index.css',
    '@fontsource-variable/geist-mono/index.css',
    '~/assets/style/main.css',
  ],
  content: {
    experimental: { sqliteConnector: bun ? 'bun' : 'native' },
    database: { type: 'sqlite', filename: ':memory:' },
    renderer: { anchorLinks: false },
  },
  runtimeConfig: {
    privateResendApiKey: '',
    privateEmail: '',
  },
  routeRules: {
    '/ng': { redirect: '/' },
    '/ng/**': { redirect: '/**' },
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'X-Frame-Options': 'DENY',
      },
    },
  },
  compatibilityDate: '2026-01-01',
  nitro: {
    preset: bun ? 'bun' : 'node-server',
  },
  i18n: {
    baseUrl: 'https://psyone.dev',
    locales: [
      { code: 'ng', language: 'en-NG', name: 'English (Nigeria)' },
      { code: 'en', language: 'en-US', name: 'English (US)' },
    ],
    strategy: 'prefix_except_default',
    defaultLocale: 'ng',
    detectBrowserLanguage: false,
  },
})
