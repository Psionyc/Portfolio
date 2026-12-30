import { describe, expect, it } from 'vitest'
import { companies, formatTvl, tvlHeadline } from '../app/utils/security-record'

describe('Security page', () => {
  it('sums each public figure once before rounding the combined value', () => {
    const total = companies.reduce((sum, company) => sum + company.tvl, 0)
    expect(new Set(companies.map(company => company.source)).size).toBe(companies.length)
    expect(tvlHeadline).toBe(formatTvl(Math.round(total / 100_000) * 100_000))
  })

  it('displays a reported zero and keeps the TVL source attached to each logo', () => {
    expect(formatTvl(0)).toBe('$0')
    for (const company of companies) {
      expect(company.source).toMatch(/^https:\/\/defillama\.com\//)
      expect(company.metric).toContain('TVL')
      expect(company.logo).toMatch(/\.(svg|png)$/)
    }
  })
})
