'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

const demoQuestions = [
  {
    week: 3,
    question: 'The full form of SDGs is ___.',
    options: [
      'Sustainable Development Guide',
      'Sensitive Development Guide',
      'Sustainable Driving Goals',
      'Sustainable Development Goals',
    ],
    correct: 3,
    pick: 3,
  },
  {
    week: 5,
    question: 'Classical conditioning was first studied systematically by ___.',
    options: ['B. F. Skinner', 'Ivan Pavlov', 'Jean Piaget', 'Albert Bandura'],
    correct: 1,
    pick: 2,
  },
];

// phases: 0 = idle, 1 = hovering pick, 2 = revealed
export function HeroDemo() {
  const [qIndex, setQIndex] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Reduced motion: leave the demo still on its first question.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const durations = [1400, 900, 2600];
    const t = setTimeout(() => {
      if (phase < 2) setPhase(phase + 1);
      else {
        setPhase(0);
        setQIndex(i => (i + 1) % demoQuestions.length);
      }
    }, durations[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  const q = demoQuestions[qIndex];
  const isRight = q.pick === q.correct;

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      {/* glow behind the window */}
      <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_30%,rgba(234,88,12,0.28),transparent_70%)] blur-2xl" />

      <div className="relative rounded-2xl border border-white/10 bg-zinc-900/60 p-1.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {/* window chrome */}
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <div className="ml-3 flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 text-center text-[11px] text-zinc-500">
            mockit / practice / study-mode
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 md:grid-cols-[1fr_220px]">
          {/* question pane */}
          <div className="bg-zinc-950 p-5 text-left sm:p-7">
            <div className="mb-5 flex items-center justify-between text-xs">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-400">
                Week {q.week}
              </span>
              <span className="text-zinc-500">Question {qIndex + 4} / 10</span>
            </div>
            <div className="mb-6 h-1 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-[width] duration-700 ease-out"
                style={{ width: `${(qIndex + 4) * 10}%` }}
              />
            </div>

            <p key={`q-${qIndex}`} className="landing-fade-up mb-5 text-base font-medium leading-snug text-white sm:text-lg">
              {q.question}
            </p>

            <div className="space-y-2">
              {q.options.map((opt, i) => {
                const picked = i === q.pick && phase >= 1;
                const revealed = phase === 2;
                const correct = revealed && i === q.correct;
                const wrong = revealed && picked && !isRight;
                return (
                  <div
                    key={`${qIndex}-${i}`}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-all duration-300 ${
                      correct
                        ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300'
                        : wrong
                          ? 'border-rose-500/60 bg-rose-500/10 text-rose-300'
                          : picked
                            ? 'border-orange-500/50 bg-orange-500/[0.06] text-white'
                            : 'border-white/[0.07] text-zinc-400'
                    }`}
                  >
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-md text-[11px] font-semibold transition-colors ${
                        correct ? 'bg-emerald-500/20' : wrong ? 'bg-rose-500/20' : 'bg-white/5 text-zinc-300'
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {correct && <Check className="size-4" strokeWidth={3} />}
                  </div>
                );
              })}
            </div>

            <div
              className={`mt-4 overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.02] text-xs leading-relaxed text-zinc-400 transition-all duration-500 ${
                phase === 2 ? 'max-h-24 px-3 py-2.5 opacity-100' : 'max-h-0 border-transparent px-3 py-0 opacity-0'
              }`}
            >
              <span className={isRight ? 'font-medium text-emerald-400' : 'font-medium text-rose-400'}>
                {isRight ? 'Correct. ' : 'Not quite. '}
              </span>
              Study mode shows the right answer the moment you pick one.
            </div>
          </div>

          {/* side panel */}
          <div className="hidden flex-col gap-4 bg-zinc-950/80 p-5 text-left md:flex">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Session</p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight text-white">{2 + qIndex + (phase === 2 && isRight ? 1 : 0)}</span>
                <span className="text-sm text-zinc-500">/ {qIndex + 3 + (phase === 2 ? 1 : 0)} correct</span>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 10 }).map((_, i) => {
                const done = i < qIndex + 3;
                const current = i === qIndex + 3;
                return (
                  <span
                    key={i}
                    className={`aspect-square rounded-md border text-[10px] ${
                      current
                        ? 'border-orange-500/60 bg-orange-500/15'
                        : done
                          ? i === 1 ? 'border-rose-500/30 bg-rose-500/15' : 'border-emerald-500/30 bg-emerald-500/15'
                          : 'border-white/[0.06] bg-white/[0.02]'
                    }`}
                  />
                );
              })}
            </div>
            <div className="mt-auto space-y-2">
              {['Study', 'Test', 'Exam'].map((m, i) => (
                <div
                  key={m}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                    i === 0 ? 'border-orange-500/40 bg-orange-500/10 text-orange-200' : 'border-white/[0.06] text-zinc-500'
                  }`}
                >
                  {m} mode
                  {i === 2 && <span className="text-[10px] text-zinc-600">75 Qs</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
