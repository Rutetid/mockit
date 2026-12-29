'use client';

import { useState } from 'react';
import { Bug, CheckCircle2, Lightbulb, Loader2, MessageSquarePlus, Send } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PrimaryButton } from '@/components/quiz/quiz-header';
import { Input, Textarea } from '@/components/ui/input';
import { GitHubIcon } from '@/components/landing/icons';

const tips = [
  { icon: Bug, title: 'Wrong answer?', body: 'Tell us the course, week and question text so we can fix it fast.' },
  { icon: Lightbulb, title: 'Idea or request', body: 'New course, new week or a feature you want. We read everything.' },
];

export default function FeedbackPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !feedback.trim()) {
      setStatus('error');
      setMessage('Please fill all fields');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, feedback }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setMessage('Thank you for your feedback!');
        setName('');
        setEmail('');
        setFeedback('');
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong');
      }
    } catch {
      setStatus('error');
      setMessage('Failed to submit. Please try again.');
    }
  };

  const loading = status === 'loading';

  return (
    <AppShell>
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <div className="md:pt-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-400">
            <MessageSquarePlus className="size-3.5 text-orange-400" />
            Feedback
          </span>
          <h1 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Help make MockIt better
          </h1>
          <p className="mt-3 text-zinc-400">Spotted an error or have an idea? Send it over. Every report helps the next student.</p>

          <div className="mt-8 space-y-3">
            {tips.map(t => (
              <div key={t.title} className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-orange-300">
                  <t.icon className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{t.title}</p>
                  <p className="mt-0.5 text-sm text-zinc-500">{t.body}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://github.com/Rutetid/mockit/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <GitHubIcon className="size-4" />
            Prefer GitHub? Open an issue
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative space-y-5 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-orange-500/15 blur-3xl" />
          <div className="relative grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="fb-name" className="text-sm text-zinc-300">Name</label>
              <Input id="fb-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" disabled={loading} />
            </div>
            <div className="space-y-2">
              <label htmlFor="fb-email" className="text-sm text-zinc-300">Email</label>
              <Input
                id="fb-email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={loading}
              />
            </div>
          </div>

          <div className="relative space-y-2">
            <label htmlFor="fb-message" className="text-sm text-zinc-300">Message</label>
            <Textarea
              id="fb-message"
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              placeholder="Tell us what you think or report any errors…"
              className="min-h-[160px] resize-none"
              disabled={loading}
            />
          </div>

          {message && (
            <div
              role="status"
              className={`relative flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${
                status === 'success'
                  ? 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-300'
                  : 'border-rose-500/25 bg-rose-500/[0.07] text-rose-300'
              }`}
            >
              {status === 'success' && <CheckCircle2 className="size-4 shrink-0" />}
              {message}
            </div>
          )}

          <PrimaryButton type="submit" disabled={loading} className="relative h-12 w-full text-[15px]">
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            {loading ? 'Sending…' : 'Send feedback'}
          </PrimaryButton>
        </form>
      </div>
    </AppShell>
  );
}
