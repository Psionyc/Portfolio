<script setup lang="ts">
import { ArrowDown, ArrowUpRight, Download } from '@lucide/vue'

const { profile } = useAppConfig()
const formatter = new Intl.DateTimeFormat('en-NG', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false })
const clock = useState('lagos-time', () => formatter.format(new Date()))
let timer: ReturnType<typeof setInterval>
onMounted(() => {
  timer = setInterval(() => clock.value = formatter.format(new Date()), 15000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="editorial">
    <section
      id="home"
      class="cover"
    >
      <div class="cover-inner ruled">
        <div class="cover-info">
          <span><i class="dot" />{{ $t('global.available') }}</span>
          <span>{{ $t('global.country') }} &nbsp; / &nbsp; {{ clock }} WAT</span>
        </div>
        <div class="wordmark">
          <div
            class="dial"
            aria-hidden="true"
          />
          <h1>
            <span class="sr">{{ profile.name }}, known as Psyone</span>
            <span
              class="word-left"
              aria-hidden="true"
            >Psy</span>
            <span
              class="word-right"
              aria-hidden="true"
            >one</span>
          </h1>
          <div class="portrait-print">
            <img
              :src="profile.picture"
              width="1254"
              height="1254"
              fetchpriority="high"
              alt="Samuel Ige in an Ionic Labs shirt"
            >
          </div>
        </div>
        <div class="cover-signature">
          <p>{{ profile.name }}</p>
          <h2>Security researcher <em>&amp;</em> full-stack engineer</h2>
        </div>
        <div class="cover-links">
          <SocialLinks />
          <a
            class="read-down"
            href="#security"
            aria-label="Scroll to security research"
          ><ArrowDown :size="23" /></a>
          <a
            :href="profile.resume"
            class="print-cv"
            download
          >{{ $t('global.cv') }} <Download :size="16" /></a>
        </div>
      </div>
    </section>
    <section
      id="security"
      class="sheet"
    >
      <div class="ruled">
        <div class="statement">
          <span aria-hidden="true">(</span>
          <slot name="intro" />
          <span aria-hidden="true">)</span>
        </div>
        <div class="issue-heading">
          <h2>Security <em>research.</em></h2>
          <NuxtLinkLocale to="/security">
            View track record <ArrowUpRight :size="18" />
          </NuxtLinkLocale>
        </div>
        <SecurityProfiles />
      </div>
    </section>
    <section
      id="works"
      class="folio-section"
    >
      <div class="ruled">
        <div class="issue-heading">
          <h2>Selected <em>projects.</em></h2>
          <NuxtLinkLocale to="/works">
            {{ $t('global.all') }} <ArrowUpRight :size="18" />
          </NuxtLinkLocale>
        </div>
        <ProjectList featured />
      </div>
    </section>
    <section
      id="about"
      class="folio-section"
    >
      <div class="ruled split">
        <div>
          <h2>Five years <em>in code.</em></h2>
          <p>I’ve built web products for crowdfunding, crypto trading and property investment. Today I also review the smart contracts behind DeFi products as Psyone.</p>
          <div class="tool-row">
            <img
              src="../../assets/icons/nuxt.svg"
              alt="Nuxt"
            >
            <img
              src="../../assets/icons/nextjs.svg"
              alt="Next.js"
            >
            <img
              src="../../assets/icons/rust.svg"
              alt="Rust"
            >
            <img
              src="../../assets/icons/nest.svg"
              alt="NestJS"
            >
            <img
              src="../../assets/icons/tailwind.svg"
              alt="Tailwind CSS"
            >
            <img
              src="../../assets/icons/flyio.svg"
              alt="Fly.io"
            >
          </div>
          <NuxtLinkLocale to="/about">
            {{ $t('global.more') }} <ArrowUpRight :size="18" />
          </NuxtLinkLocale>
        </div>
        <ExperienceList />
      </div>
    </section>
    <section
      id="pricing"
      class="sheet"
    >
      <div class="ruled">
        <div class="issue-heading">
          <h2>Services <em>&amp; pricing.</em></h2>
        </div>
        <ServiceList />
      </div>
    </section>
    <div class="ruled">
      <HomeFaq />
    </div>
  </div>
</template>

<style src="../../assets/style/editorial.css"></style>
