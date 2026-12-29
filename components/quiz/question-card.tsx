'use client';

import { Check, X } from 'lucide-react';
import type { ShuffledOption } from '@/lib/utils';

const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F'];

interface QuestionCardProps {
  index: number;
  week: number;
  question: string;
  options: ShuffledOption[];
  selected: number | null;
  /** When true, correct/incorrect colours are shown and options lock. */
  reveal?: boolean;
  onSelect: (optionIndex: number) => void;
}

export function QuestionCard({ index, week, question, options, selected, reveal = false, onSelect }: QuestionCardProps) {
  const answered = selected !== null;
  const gotIt = reveal && answered && options[selected].isCorrect;

  return (
    <article
      className={`rounded-2xl border bg-gradient-to-b from-white/[0.035] to-white/[0.01] p-5 transition-colors sm:p-6 ${
        reveal ? (gotIt ? 'border-emerald-500/25' : 'border-rose-500/25') : answered ? 'border-white/[0.12]' : 'border-white/[0.07]'
      }`}
    >
      <div className="mb-4 flex items-center gap-2 text-xs">
        <span className="font-mono text-zinc-500">Q{String(index + 1).padStart(2, '0')}</span>
        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-zinc-400">Week {week}</span>
        {reveal && (
          <span
            className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${
              gotIt ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'
            }`}
          >
            {gotIt ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
            {gotIt ? 'Correct' : 'Incorrect'}
          </span>
        )}
        {!reveal && answered && <span className="ml-auto size-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.9)]" />}
      </div>

      <h2 className="mb-5 text-[15px] font-medium leading-relaxed text-white sm:text-base">{question}</h2>

      <div className="space-y-2">
        {options.map((option, i) => {
          const isSelected = selected === i;
          const isRight = reveal && option.isCorrect;
          const isWrong = reveal && isSelected && !option.isCorrect;

          const tone = isRight
            ? 'border-emerald-500/50 bg-emerald-500/[0.08] text-emerald-200'
            : isWrong
              ? 'border-rose-500/50 bg-rose-500/[0.08] text-rose-200'
              : reveal
                ? 'border-white/[0.05] text-zinc-500'
                : isSelected
                  ? 'border-orange-500/60 bg-orange-500/[0.08] text-white shadow-[0_0_0_3px_rgba(249,115,22,0.08)]'
                  : 'border-white/[0.08] text-zinc-300 hover:border-white/20 hover:bg-white/[0.03]';

          const chip = isRight
            ? 'bg-emerald-500/20 text-emerald-200'
            : isWrong
              ? 'bg-rose-500/20 text-rose-200'
              : isSelected && !reveal
                ? 'bg-orange-500 text-white'
                : 'bg-white/[0.05] text-zinc-400';

          return (
            <button
              key={i}
              type="button"
              onClick={() => !reveal && onSelect(i)}
              disabled={reveal}
              aria-pressed={isSelected}
              className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-all duration-200 active:scale-[0.99] disabled:active:scale-100 ${tone} ${
                reveal ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span className={`grid size-6 shrink-0 place-items-center rounded-md text-[11px] font-semibold transition-colors ${chip}`}>
                {optionLabels[i]}
              </span>
              <span className="flex-1 leading-snug">{option.text}</span>
              {isRight && <Check className="size-4 shrink-0" strokeWidth={3} />}
              {isWrong && <X className="size-4 shrink-0" strokeWidth={3} />}
            </button>
          );
        })}
      </div>
    </article>
  );
}
