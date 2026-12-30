// Public protocol-level values in USD. Never add private submission data here.
export const tvlSnapshot = '2026-12-30'
export const protocols = [
  { name: 'Metric', category: 'Decentralised exchange', tvl: 36651626, url: 'https://defillama.com/protocol/metric-v1' },
  { name: 'Plether', category: 'Perpetual futures', tvl: 85818, url: 'https://defillama.com/protocol/plether' },
  { name: 'ENS', category: 'Ethereum naming', tvl: null, url: 'https://ens.domains/' },
  { name: 'XRPL Lending Protocol', category: 'On-chain lending', tvl: null, url: 'https://xrpl.org/' },
  { name: 'Tare', category: 'Web3', tvl: null, url: null },
]
export const trackedTvl = protocols.reduce((total, item) => total + (item.tvl ?? 0), 0)
export const tvlHeadline = '$' + Math.floor(trackedTvl / 1000000) + 'M+'
