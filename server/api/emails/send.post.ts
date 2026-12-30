import { contactEmail, contactSchema } from '../../utils/contact'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  if (!config.privateResendApiKey || !config.privateEmail)
    throw createError({ statusCode: 503, statusMessage: 'Email unavailable' })

  const data = await readValidatedBody(event, contactSchema.parse)
  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + config.privateResendApiKey },
      body: contactEmail(data, config.privateEmail),
      retry: 0,
      timeout: 10000,
    })
    return { sent: true }
  }
  catch {
    throw createError({ statusCode: 502, statusMessage: 'Email delivery failed' })
  }
})
