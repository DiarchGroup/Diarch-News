'use client';

import { useState } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to subscribe');
      }
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p className="text-sm text-white/90 font-medium">
        ✓ Subscribed! Check your inbox.
      </p>
    );
  }

  return (
    <form className="flex w-full sm:w-auto gap-2" onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        disabled={status === 'loading'}
        className="flex-1 sm:w-64 px-3 py-2 text-sm rounded bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-[var(--color-brand-crimson)] disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-4 py-2 text-sm font-bold bg-[var(--color-brand-crimson)] text-white rounded hover:bg-[var(--color-brand-crimson)]/90 transition-colors whitespace-nowrap disabled:opacity-60"
      >
        {status === 'loading' ? '…' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p className="sr-only" role="alert">Subscription failed. Please try again.</p>
      )}
    </form>
  );
}
