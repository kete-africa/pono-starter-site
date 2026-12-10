/** The e-mail provider (Resend). Only this file knows it; keys come from the variables, never the code. */
export interface Email {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}

/** Sends one e-mail; false when the variables are missing or the provider refuses. */
export async function sendEmail(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [email.to],
      reply_to: email.replyTo,
      subject: email.subject,
      text: email.text,
    }),
  });
  return res.ok;
}
