<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const { profile } = useAppConfig()
const subject = useRoute().query.subject
const data = reactive({
  fullname: '',
  email: '',
  phone: '',
  subject: typeof subject === 'string' ? subject.slice(0, 140) : '',
  message: '',
})
const enabled = useState<boolean>('contact-enabled')
const sending = ref(false)
const result = ref('')

async function submit() {
  if (!enabled.value) {
    const body = [data.fullname, data.email, data.phone, '', data.message].join('\n')
    window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(body)
    return
  }
  sending.value = true
  result.value = ''
  try {
    await $fetch('/api/emails/send', { method: 'POST', body: data })
    Object.assign(data, { fullname: '', email: '', phone: '', subject: '', message: '' })
    result.value = 'contact.success'
  }
  catch {
    result.value = 'contact.error'
  }
  finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="wrap inner columns">
    <div>
      <h1>Let’s talk.</h1>
      <p class="lede">
        Tell me what you’re building, what you need help with and when you’d like to start.
      </p>
      <SocialLinks />
    </div>
    <form
      class="contact"
      @submit.prevent="submit"
    >
      <label>{{ $t('contact.fullname') }}<input
        v-model="data.fullname"
        name="fullname"
        required
        autocomplete="name"
        minlength="2"
        maxlength="100"
      ></label>
      <label>{{ $t('contact.email') }}<input
        v-model="data.email"
        name="email"
        type="email"
        required
        autocomplete="email"
        maxlength="254"
      ></label>
      <label>{{ $t('contact.phone') }}<input
        v-model="data.phone"
        name="phone"
        type="tel"
        autocomplete="tel"
        maxlength="40"
      ></label>
      <label>{{ $t('contact.subject') }}<input
        v-model="data.subject"
        name="subject"
        required
        minlength="3"
        maxlength="140"
      ></label>
      <label>{{ $t('contact.message') }}<textarea
        v-model="data.message"
        name="message"
        required
        minlength="10"
        maxlength="4000"
        rows="5"
      /></label>
      <button
        class="button primary"
        type="submit"
        :disabled="sending"
      >
        {{ sending ? 'Sending…' : $t(enabled ? 'contact.submit' : 'contact.draft') }} <ArrowUpRight :size="18" />
      </button>
      <p role="status">
        {{ result ? $t(result) : '' }}
      </p>
    </form>
  </div>
</template>
