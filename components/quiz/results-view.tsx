'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Home, RotateCcw, X } from 'lucide-react';
import { Confetti } from '@/components/confetti';
import type { Question } from '@/lib/types';
import type { ShuffledOption } from '@/lib/utils';
import { GhostButton, PrimaryButton } from './quiz-header';

export interface ReviewItem {
  question: Question;
  selectedAnswer: number | null;
  shuffledOptions: ShuffledOption[];
}

interface ResultsViewProps {
  title: string;
  subjectTitle: string;
  items: ReviewItem[];
  onRetry: () => void;
  onRetryWrong: () => void;
}

function scoreTone(pct: number) {
  if (pct >= 90) return { stroke: '#34d399', text: 'text-emerald-300', note: 'Outstanding. You are exam-ready.' };
  if (pct >= 70) return { stroke: '#38bdf8', text: 'text-sky-300', note: 'Solid work. Polish the few you missed.' };
  if (pct >= 50) return { stroke: '#fbbf24', text: 'text-amber-300', note: 'Getting there. Retry the wrong ones.' };
  return { stroke: '#fb7185', text: 'text-rose-300', note: 'Keep going. Study mode can help.' };
}

type Filter = 'all' | 'correct' | 'wrong';

export function ResultsView({ title, subjectTitle, items, onRetry, onRetryWrong }: ResultsViewProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const graded = items.map((it, i) => {
    const correctIndex = it.shuffledOptions.findIndex(o => o.isCorrect);
    return { ...it, index: i, correctIndex, isCorrect: it.selectedAnswer === correctIndex };
  });
  const correct = graded.filter(g => g.isCorrect).length;
  const total = graded.length;
  const wrong = total - correct;
  const unanswered = graded.filter(g => g.selectedAnswer === null).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const tone = scoreTone(pct);

  const r = 52;
  const c = 2 * Math.PI * r;

  const shown = graded.filter(g => (filter === 'all' ? true : filter === 'correct' ? g.isCorrect : !g.isCorrect));

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Confetti active={total > 0 && correct === total} />

      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full blur-3xl" style={{ background: `${tone.stroke}22` }} />
        <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <div className="relative size-36 shrink-0">
            {/* Round glow behind the ring: a box-shadow on a circle, so it can never clip square. */}
            <div
              aria-hidden="true"
              className="results-glow absolute inset-[5px] rounded-full"
              style={{
                boxShadow: `0 0 28px 2px ${tone.stroke}55, inset 0 0 22px ${tone.stroke}30`,
                opacity: 0.25 + (pct / 100) * 0.75,
              }}
            />
            <svg viewBox="0 0 120 120" className="relative size-full -rotate-90 overflow-visible">
              <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
              {pct > 0 && (
                <circle
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke={tone.stroke}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={c * (1 - pct / 100)}
                  className="results-ring"
                />
              )}
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className={`text-4xl font-semibold tracking-tight ${tone.text}`}>{pct}%</div>
                <div className="font-mono text-[11px] text-zinc-500">
                  {correct}/{total}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{subjectTitle}</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h1>
            <p className="mt-1.5 text-sm text-zinc-400">{tone.note}</p>

            <div className="mt-4 flex justify-center gap-2 text-xs sm:justify-start">
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{correct} correct</span>
              <span className="rounded-full bg-rose-500/10 px-2.5 py-1 text-rose-300">{wrong - unanswered} wrong</span>
              {unanswered > 0 && <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-zinc-400">{unanswered} skipped</span>}
            </div>
          </div>
        </div>

        <div className="relative mt-7 grid gap-2 sm:grid-cols-3">
          {wrong > 0 ? (
            <PrimaryButton onClick={onRetryWrong} className="h-11 text-sm">
              <RotateCcw className="size-4" />
              Retry wrong ({wrong})
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={onRetry} className="h-11 text-sm">
              <RotateCcw className="size-4" />
              Go again
            </PrimaryButton>
          )}
          {wrong > 0 && (
            <GhostButton onClick={onRetry} className="h-11 text-sm">
              Try all again
            </GhostButton>
          )}
          <Link
            href="/practice"
            className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.07] ${
              wrong > 0 ? '' : 'sm:col-span-2'
            }`}
          >
            <Home className="size-4" />
            Back to practice
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-white">Review</h2>
          <div className="flex rounded-full border border-white/[0.08] bg-white/[0.02] p-0.5 text-xs">
            {(
              [
                ['all', `All ${total}`],
                ['correct', `Correct ${correct}`],
                ['wrong', `Wrong ${wrong}`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-3 py-1 transition-colors ${
                  filter === key ? 'bg-white/[0.08] text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {shown.map(g => (
            <div
              key={g.question.id}
              className={`rounded-2xl border p-4 ${g.isCorrect ? 'border-emerald-500/15 bg-emerald-500/[0.03]' : 'border-rose-500/15 bg-rose-500/[0.03]'}`}
            >
              <div className="mb-2 flex items-center gap-2 text-xs">
                <span
                  className={`grid size-5 place-items-center rounded-full ${g.isCorrect ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}
                >
                  {g.isCorrect ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
                </span>
                <span className="font-mono text-zinc-500">Q{String(g.index + 1).padStart(2, '0')}</span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-zinc-400">Week {g.question.week}</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-white">{g.question.question}</p>
              <div className="mt-2.5 space-y-1 text-sm">
                <p className="text-zinc-500">
                  Your answer:{' '}
                  <span className={g.isCorrect ? 'text-emerald-300' : 'text-rose-300'}>
                    {g.selectedAnswer !== null ? g.shuffledOptions[g.selectedAnswer].text : 'Not answered'}
                  </span>
                </p>
                {!g.isCorrect && (
                  <p className="text-zinc-500">
                    Correct: <span className="text-emerald-300">{g.shuffledOptions[g.correctIndex].text}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <p className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-zinc-500">Nothing here.</p>
          )}
        </div>
      </section>
    </div>
  );
}
