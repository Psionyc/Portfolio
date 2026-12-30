import { createConfigForNuxt } from '@nuxt/eslint-config'

export default createConfigForNuxt({
  features: { stylistic: true },
}).prepend({ ignores: ['output/**', '.playwright-cli/**', '.data/**'] })
