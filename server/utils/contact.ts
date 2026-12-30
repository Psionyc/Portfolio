import { z } from 'zod'

export const contactSchema = z.object({
  fullname: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(3).max(140).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(10).max(4000),
})

export function contactEmail(data: z.infer<typeof contactSchema>, recipient: string) {
  return {
    from: 'Psyone <portfolio@mails.psyone.dev>',
    to: [recipient],
    reply_to: data.email,
    subject: 'Portfolio enquiry — ' + data.subject,
    text: [data.fullname, data.email, data.phone, '', data.message].join('\n'),
  }
}
