import { useState, type FormEvent } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { site } from '@/content';
import { sendContact } from '@/features/contact/server';

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: `${site.contact.title} — ${site.name}` }] }),
  component: Contact,
});

function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'invalid' | 'unavailable'>(
    'idle',
  );
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState('sending');
    const answer = await sendContact({
      data: {
        name: String(form.get('name') ?? ''),
        email: String(form.get('email') ?? ''),
        message: String(form.get('message') ?? ''),
      },
    });
    setState(answer.ok ? 'sent' : answer.reason);
  };
  return (
    <section>
      <h2>{site.contact.title}</h2>
      <p className="muted">{site.contact.intro}</p>
      {state === 'sent' ? (
        <p className="notice">{site.contact.sent}</p>
      ) : (
        <form onSubmit={submit}>
          <label>
            {site.contact.name}
            <input name="name" required maxLength={120} autoComplete="name" />
          </label>
          <label>
            {site.contact.email}
            <input name="email" type="email" required maxLength={200} autoComplete="email" />
          </label>
          <label>
            {site.contact.message}
            <textarea name="message" required rows={6} maxLength={4000} />
          </label>
          {state === 'invalid' && <p className="notice">{site.contact.invalid}</p>}
          {state === 'unavailable' && (
            <p className="notice">
              {site.contact.fallback}{' '}
              <a href={`mailto:${site.contact.email_address}`}>{site.contact.email_address}</a>
            </p>
          )}
          <div>
            <button className="btn" type="submit" disabled={state === 'sending'}>
              {state === 'sending' ? site.contact.sending : site.contact.send}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
