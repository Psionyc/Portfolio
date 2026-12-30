<script setup lang="ts">
import { Plus } from '@lucide/vue'
import faq from '../../../content/en/faq.json'
</script>

<template>
  <section class="block faq">
    <h2>{{ faq.subtitle }}</h2>
    <div>
      <details
        v-for="question in faq.faqQuestions.flatMap(group => group.questions)"
        :key="question.label"
      >
        <summary>{{ question.label }} <Plus :size="18" /></summary>
        <p>{{ question.content }}</p>
      </details>
    </div>
  </section>
</template>
