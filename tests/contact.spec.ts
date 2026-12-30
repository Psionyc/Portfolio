import { describe, expect, it } from 'vitest'
import { contactEmail, contactSchema } from '../server/utils/contact'

const enquiry = {
  fullname: 'Ada Ige',
  email: 'ada@example.org',
  subject: 'Business website',
  message: 'I would like to discuss a new project.',
}

describe('Contact form', () => {
  it('trims submitted details and directs replies to the sender', () => {
    const data = contactSchema.parse({ ...enquiry, fullname: '  Ada Ige ', to: 'ignored@example.org' })
    expect(contactEmail(data, 'owner@example.org')).toMatchObject({
      from: 'Psyone <portfolio@mails.psyone.dev>',
      to: ['owner@example.org'],
      reply_to: enquiry.email,
      text: expect.stringContaining('Ada Ige\n'),
    })
  })
  it.each([{ email: 'missing' }, { message: 'short' }, { subject: 'First\nSecond' }, { message: 'a'.repeat(4001) }])('rejects invalid input', (change) => {
    expect(contactSchema.safeParse({ ...enquiry, ...change }).success).toBe(false)
  })
})
