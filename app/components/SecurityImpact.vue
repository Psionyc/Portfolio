<script setup lang="ts">
import { tvlDate, tvlHeadline } from '~/utils/security-record'
</script>

<template>
  <div class="impact">
    <p>Helped protect projects with <strong>{{ tvlHeadline }}</strong> in combined TVL<span aria-hidden="true">&nbsp;😉</span></p>
    <small>DefiLlama · {{ tvlDate }}</small>
  </div>
</template>

<style scoped>
.impact p {
  color: var(--ink);
  font-size: clamp(18px,1.65vw,26px);
  letter-spacing: -.025em;
  line-height: 1.45;
  text-wrap: balance;
}
.impact strong {
  color: var(--accent);
  display: inline-block;
  vertical-align: -.065em;
  margin-inline: .08em;
  font-size: 1.9em;
  line-height: 1;
  font-weight: 530;
  letter-spacing: -.055em;
}
.impact small { display: block; font: 12px/1.5 var(--mono); color: var(--muted); margin-top: 10px; }
@media(max-width: 740px) {
  .impact p { font-size: 18px; }
  .impact strong { font-size: 1.4em; }
}
</style>
