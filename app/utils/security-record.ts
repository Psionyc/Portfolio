// Public USD snapshot. Chain totals exclude constituent protocols as separate rows.
// edgeX and TermMax are on different chains from Katana and Obyte. OnRe's
// Solana RWA dashboard reports DeFi-active TVL separately from assets under management.
export const tvlDate = '30 Dec 2026'

export const companies = [
  {
    name: 'Katana',
    logo: 'katana.svg',
    url: 'https://katana.network/',
    metric: 'Network TVL',
    tvl: 14_824_627,
    source: 'https://defillama.com/chain/katana',
  },
  {
    name: 'Beanstalk',
    logo: 'beanstalk.svg',
    url: 'https://bean.money/',
    metric: 'Protocol TVL',
    tvl: 0,
    source: 'https://defillama.com/protocol/beanstalk',
  },
  {
    name: 'edgeX',
    logo: 'edgex.svg',
    url: 'https://www.edgex.exchange/',
    metric: 'Bridge TVL',
    tvl: 58_269_248,
    source: 'https://defillama.com/protocol/edgex-bridge',
  },
  {
    name: 'TermMax',
    logo: 'termmax.png',
    url: 'https://ts.finance/termmax',
    metric: 'Protocol TVL',
    tvl: 157_754,
    source: 'https://defillama.com/protocol/termmax',
  },
  {
    name: 'OnRe',
    logo: 'onre.svg',
    url: 'https://www.onre.finance/',
    metric: 'DeFi-active TVL',
    tvl: 249_060_000,
    source: 'https://defillama.com/rwa/platform/onre',
  },
  {
    name: 'Obyte',
    logo: 'obyte.svg',
    url: 'https://obyte.org/',
    metric: 'Network TVL',
    tvl: 555_910,
    source: 'https://defillama.com/chain/obyte',
  },
] as const

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatTvl(value: number) {
  return usd.format(value)
}

const total = companies.reduce((sum, company) => sum + company.tvl, 0)
export const tvlHeadline = formatTvl(Math.round(total / 100_000) * 100_000)
