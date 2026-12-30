<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { protocols, tvlHeadline, tvlSnapshot } from '~/utils/security-record'

const { socials } = useAppConfig()
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumSignificantDigits: 3 })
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
          <p>I review smart contracts for DeFi protocols with <strong>{{ tvlHeadline }}</strong> in combined TVL.</p>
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
    </section>
    <section
      class="sheet"
      aria-labelledby="protocols-title"
    >
      <div class="ruled results">
        <div class="issue-heading">
          <h2 id="protocols-title">
            Selected <em>protocols.</em>
          </h2>
          <time :datetime="tvlSnapshot">30 December 2026 · USD</time>
        </div>
        <ul>
          <li
            v-for="row in protocols"
            :key="row.name"
          >
            <component
              :is="row.url ? 'a' : 'div'"
              :href="row.url || undefined"
              class="result-link"
              :target="row.url ? '_blank' : undefined"
              :rel="row.url ? 'noopener noreferrer' : undefined"
            >
              <div>
                <h3>{{ row.name }}</h3>
                <span class="tvl">{{ row.tvl === null ? 'TVL unavailable' : usd.format(row.tvl) + ' TVL' }}</span>
              </div>
              <span class="origin">{{ row.category }}</span>
              <ArrowUpRight
                v-if="row.url"
                :size="20"
              />
            </component>
          </li>
        </ul>
        <p class="source">
          Total value locked (TVL) is a snapshot of protocol deposits. The combined figure uses DefiLlama data for Metric V1 and Plether only.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.research :is(.research-intro, .results) { padding: clamp(48px, 5.8vw, 98px) 2%; }
.research-intro { display: flex; justify-content: space-between; align-items: center; gap: 32px; }
.research-intro h1 { font-size: clamp(54px, 7.4vw, 128px); font-weight: 480; letter-spacing: -.065em; line-height: 1; }
.research-intro p { margin-top: 16px; font-size: clamp(17px,1.45vw,22px); letter-spacing: -.02em; }
.research-intro strong { color: var(--ink); font-weight: 550; }
.research-profiles { display: grid; width: 22%; }
.research-profiles a { display: flex; align-items: center; gap: 14px; padding: 16px 0; font-weight: 510; }
.research-profiles a + a { border-top: 1px solid var(--line); }
.research-profiles a:hover, a.result-link:hover { color: var(--accent); }
.research-profiles svg { margin-left: auto; color: var(--accent); }
.research-profiles img { object-fit: contain; }
.results .issue-heading { margin-bottom: 36px; align-items: baseline; }
.results h2 { font-size: clamp(36px,4.2vw,68px); }
.results time, .origin, .source { color: var(--muted); }
.results time, .tvl { font: 450 12px/1.4 var(--mono); text-transform: uppercase; letter-spacing: .04em; }
.results ul { list-style: none; padding: 0; border-bottom: 1px solid var(--line); }
.result-link { display: grid; align-items: center; grid-template-columns: 52% 1fr auto; padding-block: 18px; border-top: 1px solid var(--line); }
.tvl { color: var(--accent); }
.result-link h3 { font-weight: 490; font-size: clamp(21px,1.85vw,29px); letter-spacing: -.035em; }
.result-link svg { transition: transform .25s; }
.result-link:hover svg { transform: translate(2px,-2px); }
.source { font-size: 14px; margin-top: 23px; max-width: 70ch; }
@media(max-width: 920px) {
  .research-intro { flex-direction: column; align-items: start; gap: 18px; }
  .research-profiles { width: auto; display: flex; gap: 30px; }
  .research-profiles a { gap: 8px; }
  .research-profiles a + a { border-top: 0; }
}
@media(max-width: 740px) {
  .research .ruled { background-size: 200% 100%; }
  .research :is(.research-intro,.results) { padding: 46px 4%; }
  .research-intro h1 { font-size: clamp(54px,11.4vw,68px); text-wrap: balance; }
  .research-intro p { max-width: 33ch; }
  .research-profiles { gap: 24px; flex-wrap: wrap; }
  .research-profiles a { padding-block: 6px; font-size: 15px; }
  .research-profiles img { width: 19px; }
  .results .issue-heading { margin-bottom: 24px; }
  .result-link { grid-template-columns: 1fr 20px; padding-block: 16px; }
  .origin { display: none; }
}
</style>
