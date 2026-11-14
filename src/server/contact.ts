import { createServerFn } from '@tanstack/react-start';

interface Input {
  name: string;
  email: string;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Sends the contact message by email through Resend when RESEND_API_KEY, CONTACT_TO and
 * CONTACT_FROM are set (variables, never in the code); otherwise says so, and the page shows a link.
 */
export const sendContact = createServerFn({ method: 'POST' })
  .validator((input: Input) => ({
    name: String(input.name).trim().slice(0, 120),
    email: String(input.email).trim().slice(0, 200),
    message: String(input.message).trim().slice(0, 4000),
  }))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; reason: 'invalid' | 'unavailable' }> => {
    if (!data.name || !EMAIL.test(data.email) || data.message.length < 5)
      return { ok: false, reason: 'invalid' };
    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    const from = process.env.CONTACT_FROM;
    if (!key || !to || !from) return { ok: false, reason: 'unavailable' };
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Contact — ${data.name}`,
        text: `${data.message}\n\n${data.name} <${data.email}>`,
      }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: 'unavailable' };
  });
