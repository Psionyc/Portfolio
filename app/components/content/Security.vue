<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { contests, immunefi, sherlock } from '~/utils/security-record'

const { socials } = useAppConfig()
const { bounties, audits } = immunefi
const stats = [
  { label: 'Immunefi reports', value: bounties.total + audits.total, detail: `${bounties.total} bounty · ${audits.total} audit` },
  { label: 'Critical reports', value: bounties.critical + audits.critical, detail: `${bounties.critical} bounty · ${audits.critical} audit` },
  { label: 'High severity', value: bounties.high + audits.high, detail: `${bounties.high} bounty · ${audits.high} audit` },
  { label: 'Sherlock payouts', value: sherlock.length, detail: sherlock.map(item => item.name).join(' · ') },
]
</script>

<template>
  <div class="editorial research">
    <section
      class="ruled"
      aria-labelledby="research-title"
    >
      <div class="research-intro">
        <div>
          <h1 id="research-title">
            Security <em>research.</em>
          </h1>
          <p>Smart contract audits and bug bounties by Psyone.</p>
        </div>
        <div class="research-profiles">
          <a
            :href="socials.immunefi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/immunefi.svg"
              alt=""
              width="22"
              height="22"
            > Immunefi <ArrowUpRight :size="17" />
          </a>
          <a
            :href="socials.sherlock"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/sherlock.svg"
              alt=""
              width="22"
              height="22"
            > Sherlock <ArrowUpRight :size="17" />
          </a>
        </div>
      </div>
      <dl class="totals">
        <div
          v-for="stat in stats"
          :key="stat.label"
        >
          <dt>{{ stat.label }}</dt>
          <dd>{{ stat.value }}<small>{{ stat.detail }}</small></dd>
        </div>
      </dl>
    </section>

    <section
      class="sheet"
      aria-labelledby="results-title"
    >
      <div class="ruled results">
        <div class="issue-heading">
          <h2 id="results-title">
            Competition <em>results.</em>
          </h2>
          <time datetime="2026-12">As of December 2026</time>
        </div>
        <ol>
          <li
            v-for="row in contests"
            :key="row.name"
          >
            <a
              :href="row.url"
              class="result-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="rank"><span class="sr">Rank </span>#{{ row.rank }}</span>
              <strong>{{ row.name }}</strong>
              <span class="origin">{{ row.platform }}</span>
              <ArrowUpRight :size="20" />
            </a>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>

<style scoped>
.research :is(.research-intro, .results) { padding: clamp(52px, 6vw, 98px) 2%; }
.research-intro { display: flex; justify-content: space-between; align-items: center; gap: 32px; }
.research-intro h1 { font-size: clamp(54px, 7.4vw, 128px); font-weight: 480; letter-spacing: -.065em; line-height: 1; }
.research-intro p { margin-top: 16px; font-size: clamp(17px,1.45vw,22px); letter-spacing: -.02em; }
.research-profiles { display: grid; width: 22%; }
.research-profiles a { display: flex; align-items: center; gap: 14px; padding: 16px 0; font-weight: 510; }
.research-profiles a + a { border-top: 1px solid var(--line); }
.research-profiles a:hover, .result-link:hover { color: var(--accent); }
.research-profiles svg { margin-left: auto; color: var(--accent); }
.research-profiles img { object-fit: contain; }
.totals { border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(4,1fr); }
.totals > div { padding: clamp(30px,3.4vw,56px) 8%; }
.totals dt, .results time { font: 450 12px/1.4 var(--mono); text-transform: uppercase; letter-spacing: .05em; }
.totals dt { color: var(--muted); }
.totals dd { margin-top: 16px; font-size: clamp(56px,6.1vw,100px); line-height: 1; letter-spacing: -.06em; font-weight: 410; }
.totals small { display: block; font: 400 14px/1.5 'Geist Variable',sans-serif; letter-spacing: 0; margin-top: 10px; color: var(--muted); }
.results .issue-heading { margin-bottom: 36px; align-items: baseline; }
.results h2 { font-size: clamp(36px,4.2vw,68px); }
.results time, .origin { color: var(--muted); }
.results ol { list-style: none; padding: 0; border-bottom: 1px solid var(--line); }
.result-link { display: grid; align-items: center; grid-template-columns: 26.04% 52.08% 1fr auto; padding-block: 21px; border-top: 1px solid var(--line); }
.rank { font: 460 17px var(--mono); color: var(--accent); }
.result-link strong { font-weight: 490; font-size: clamp(21px,1.85vw,29px); letter-spacing: -.035em; }
.result-link svg { transition: transform .25s; }
.result-link:hover svg { transform: translate(2px,-2px); }
@media(max-width: 920px) {
  .research-intro { flex-direction: column; align-items: start; gap: 18px; }
  .research-profiles { width: auto; display: flex; gap: 30px; }
  .research-profiles a { gap: 8px; }
  .research-profiles a + a { border-top: 0; }
  .totals > div { padding-block: 30px; }
  .totals dt { font-size: 11px; }
  .totals small { font-size: 13px; }
}
@media(max-width: 740px) {
  .research .ruled { background-size: 200% 100%; }
  .research :is(.research-intro,.results) { padding: 46px 4%; }
  .research-intro h1 { font-size: clamp(54px,11.4vw,68px); text-wrap: balance; }
  .research-intro p { max-width: 30ch; }
  .research-profiles { gap: 24px; flex-wrap: wrap; }
  .research-profiles a { padding-block: 6px; font-size: 15px; }
  .research-profiles img { width: 19px; }
  .totals { grid-template-columns: 1fr 1fr; }
  .totals > div:nth-child(n+3) { border-top: 1px solid var(--line); }
  .totals dt { font-size: clamp(9px,2.65vw,12px); letter-spacing: .02em; }
  .totals dd { margin-top: 12px; }
  .totals small { font-size: clamp(11px,3vw,14px); }
  .results .issue-heading { margin-bottom: 24px; }
  .result-link { grid-template-columns: 18% 1fr 22px; padding-block: 16px; row-gap: 4px; }
  .rank { font-size: 14px; }
  .result-link strong { font-size: clamp(17px,4.6vw,22px); }
  .origin { grid-row: 2; grid-column: 2; font-size: 13px; }
}
</style>
