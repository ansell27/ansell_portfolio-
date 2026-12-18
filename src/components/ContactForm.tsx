import { useState } from 'react';
import type { FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'mt-1 block min-h-11 w-full rounded-xl border border-white/25 bg-[#05070d] px-4 py-2 text-fg placeholder:text-slate-400';

/** Rendered only when VITE_FORMSPREE_ID is set. */
export default function ContactForm({ formId }: { formId: string }) {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
      <div>
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-email">Your email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" required rows={5} className={field} />
      </div>
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p role="status" aria-live="polite" className="min-h-6 text-sm">
        {status === 'sent' && 'Thanks! Your message was sent.'}
        {status === 'error' && (
          <span className="text-amber-300">
            Something went wrong. Please use the email address in the contact details instead.
          </span>
        )}
      </p>
    </form>
  );
}
