import { createServerFn } from '@tanstack/react-start';
import { sendEmail } from '@/platform/email';
import { cleanContact, readyToSend, type ContactInput } from './domain';

/**
 * Sends the contact message by e-mail when RESEND_API_KEY, CONTACT_TO and CONTACT_FROM are set
 * (variables, never in the code); otherwise says so, and the page shows a link.
 */
export const sendContact = createServerFn({ method: 'POST' })
  .validator((input: ContactInput) => cleanContact(input))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; reason: 'invalid' | 'unavailable' }> => {
    if (!readyToSend(data)) return { ok: false, reason: 'invalid' };
    const to = process.env.CONTACT_TO;
    if (!to) return { ok: false, reason: 'unavailable' };
    const sent = await sendEmail({
      to,
      replyTo: data.email,
      subject: `Contact — ${data.name}`,
      text: `${data.message}\n\n${data.name} <${data.email}>`,
    });
    return sent ? { ok: true } : { ok: false, reason: 'unavailable' };
  });
