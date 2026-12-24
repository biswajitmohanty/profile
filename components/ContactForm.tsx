'use client';

import { useState } from 'react';
import { person } from '@/data/portfolio';

const field = 'mt-1 w-full rounded-md border-2 border-on-sun bg-white px-3 py-2.5 text-on-sun';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const reason = res.status === 400 ? (await res.json()).error : '';
        setError(reason || `The message didn’t send. Email ${person.email} instead.`);
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('sent');
    } catch {
      setError(`The message didn’t send. Email ${person.email} instead.`);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label>Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
      <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
      <label>Subject<input name="subject" required maxLength={150} className={field} /></label>
      <label>Message<textarea name="message" required maxLength={5000} rows={5} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button disabled={status === 'sending'} className="button bg-on-sun text-white">
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>
      <p role="status">
        {status === 'sent' && 'Message sent.'}
        {status === 'error' && error}
      </p>
    </form>
  );
}
