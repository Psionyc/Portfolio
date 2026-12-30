<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { companies, formatTvl } from '~/utils/security-record'

const { socials } = useAppConfig()
</script>

<template>
  <div class="editorial research">
    <section
      class="ruled research-intro"
      aria-labelledby="research-title"
    >
      <div>
        <h1 id="research-title">
          Security <em>research.</em>
        </h1>
        <SecurityImpact />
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
    </section>
    <section
      class="sheet"
      aria-label="Selected networks and protocols"
    >
      <div class="ruled">
        <ul class="company-grid">
          <li
            v-for="company in companies"
            :key="company.name"
            class="company"
          >
            <a
              class="company-name"
              :href="company.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                :src="'/brands/' + company.logo"
                alt=""
                width="48"
                height="48"
              >
              {{ company.name }}
            </a>
            <a
              class="company-tvl"
              :href="company.source"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="company.name + ' ' + company.metric + ' ' + formatTvl(company.tvl) + ' on DefiLlama'"
            >
              <strong>{{ formatTvl(company.tvl) }}</strong> {{ company.metric }}
              <ArrowUpRight :size="14" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.research-intro { padding: clamp(64px,7.5vw,120px) 2%; display: flex; justify-content: space-between; align-items: center; gap: 32px; }
.research-intro h1 { font-size: clamp(54px, 7.4vw, 128px); font-weight: 480; letter-spacing: -.065em; line-height: 1; }
.research-intro .impact { margin-top: 24px; }

.research-profiles { display: grid; width: 22%; }
.research-profiles a { display: flex; align-items: center; gap: 14px; padding: 16px 0; font-weight: 510; }
.research-profiles a + a { border-top: 1px solid var(--line); }
.research-profiles a:hover, .company a:hover { color: var(--accent); }
.research-profiles svg { margin-left: auto; color: var(--accent); }
.research img { object-fit: contain; }
.research .sheet .ruled { background: none; padding: 0; }
.company-grid { list-style: none; display: grid; grid-template-columns: repeat(3,1fr); padding: 0; }
.company { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; min-height: clamp(170px,14vw,230px); box-shadow: inset 1px 0 var(--rule); }
.company:nth-child(3n+1) { box-shadow: none; }
.company:nth-child(n+4) { border-top: 1px solid var(--rule); }
.company-name { display: flex; justify-content: center; align-items: center; gap: 14px; font-size: clamp(27px,2.7vw,46px); font-weight: 600; letter-spacing: -.05em; }
.company-tvl { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: 15px; }
.company-tvl strong { font-weight: 560; color: var(--accent); font-size: 18px; letter-spacing: -.025em; }
.company-tvl:hover strong { text-decoration: underline; text-underline-offset: 3px; }
.company img { width: 1.23em; height: 1.23em; transition: transform .3s; }
.company a:hover img { transform: translateY(-3px); }
@media(max-width: 920px) {
  .research-intro { flex-direction: column; align-items: start; gap: 18px; }
  .research-profiles { width: auto; display: flex; gap: 30px; }
  .research-profiles a { gap: 8px; }
  .research-profiles a + a { border-top: 0; }
}
@media(max-width: 740px) {
  .research-intro { padding: 46px 4%; background-size: 200% 100%; }
  .research-intro h1 { font-size: clamp(54px,11.4vw,68px); text-wrap: balance; }
  .research-profiles { gap: 24px; flex-wrap: wrap; }
  .research-profiles a { padding-block: 6px; font-size: 15px; }
  .research-profiles img { width: 19px; }
  .company-grid { grid-template-columns: 1fr 1fr; }
  .company:nth-child(odd) { box-shadow: none; }
  .company:nth-child(even) { box-shadow: inset 1px 0 var(--rule); }
  .company:nth-child(n+3) { border-top: 1px solid var(--rule); }
  .company { min-height: 168px; gap: 10px; }
  .company-name { flex-direction: column; gap: 8px; font-size: 21px; }
  .company-tvl { flex-direction: column; gap: 0; font-size: 12px; }
  .company-tvl strong { font-size: 16px; }
  .company-tvl svg { display: none; }

  .company img { width: 34px; height: 34px; }
}
</style>
