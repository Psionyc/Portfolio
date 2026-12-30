export const contests = [
  { name: 'Plether', platform: 'Immunefi', rank: 10, url: 'https://immunefi.com/audit-competition/plether' },
  { name: 'Metric', platform: 'Sherlock', rank: 17, url: 'https://audits.sherlock.xyz/contests/1279' },
  { name: 'ENS', platform: 'Immunefi', rank: 26, url: 'https://immunefi.com/audit-competition/audit-competition-ens' },
  { name: 'XRPL Lending Protocol', platform: 'Immunefi', rank: 40, url: 'https://immunefi.com/audit-competition/xrpl-ripple-attackathon' },
  { name: 'Tare', platform: 'Sherlock', rank: 47, url: 'https://audits.sherlock.xyz/contests/1234' },
] as const

// Sherlock also lists Immunefi events. Keep the two platforms' records separate.
export const immunefi = {
  bounties: { total: 6, critical: 1, high: 1 },
  audits: { total: 14, critical: 5, high: 3 },
}

export const sherlock = contests.filter(contest => contest.platform === 'Sherlock')
