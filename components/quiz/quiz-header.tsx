import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

const modeTone = {
  study: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  test: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  exam: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
} as const;

interface QuizHeaderProps {
  mode: keyof typeof modeTone;
  subjectTitle: string;
  answered: number;
  total: number;
  action?: ReactNode;
}

/** Sticky glass bar under the navbar with exit, mode, progress and a primary action. */
export function QuizHeader({ mode, subjectTitle, answered, total, action }: QuizHeaderProps) {
  const pct = total > 0 ? (answered / total) * 100 : 0;
  return (
    <div className="sticky top-[72px] z-40 -mx-4 mb-6 px-4 sm:top-20">
      <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/80 p-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/practice"
            aria-label="Exit to practice setup"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize ${modeTone[mode]}`}>
                {mode} mode
              </span>
              <span className="font-mono text-xs text-zinc-500">
                {answered}/{total}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-zinc-500">{subjectTitle}</p>
          </div>
          {action}
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function PrimaryButton({
  children,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_8px_30px_-10px_rgba(234,88,12,0.8)] transition-all hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_8px_36px_-8px_rgba(234,88,12,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.98] ${className}`}
    >
      {children}
    </button>
  );
}
