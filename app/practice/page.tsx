'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, BookOpen, Megaphone, PenLine, Target, X } from 'lucide-react';
import { AppShell, PageLoading } from '@/components/app-shell';
import { PrimaryButton } from '@/components/quiz/quiz-header';
import { CourseSelect } from '@/components/practice/course-select';
import {
  subjects,
  getSubject,
  getSubjectWeeks,
  resolveSubjectId,
  storeSubjectId,
  DEFAULT_SUBJECT_ID,
} from '@/lib/subjects';

type Mode = 'study' | 'test' | 'exam';

const NOTICE_KEY = 'mockit.notice.week12';

const modes: { id: Mode; title: string; blurb: string; icon: typeof BookOpen; tone: string }[] = [
  {
    id: 'study',
    title: 'Study',
    blurb: 'Answer revealed instantly',
    icon: BookOpen,
    tone: 'border-emerald-500/50 bg-emerald-500/[0.07] text-emerald-300 shadow-[0_0_0_3px_rgba(16,185,129,0.08)]',
  },
  {
    id: 'test',
    title: 'Test',
    blurb: 'Score when you submit',
    icon: PenLine,
    tone: 'border-sky-500/50 bg-sky-500/[0.07] text-sky-300 shadow-[0_0_0_3px_rgba(14,165,233,0.08)]',
  },
  {
    id: 'exam',
    title: 'Exam',
    blurb: '75 random questions',
    icon: Target,
    tone: 'border-orange-500/50 bg-orange-500/[0.07] text-orange-300 shadow-[0_0_0_3px_rgba(249,115,22,0.08)]',
  },
];

function Step({ n, title, aside, children, dim = false }: { n: number; title: string; aside?: React.ReactNode; children: React.ReactNode; dim?: boolean }) {
  return (
    <section
      className={`rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-white/[0.01] p-5 transition-opacity sm:p-6 ${dim ? 'opacity-50' : ''}`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-6 place-items-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-[11px] text-zinc-400">
          {n}
        </span>
        <h2 className="flex-1 text-sm font-medium text-white">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const [subjectId, setSubjectId] = useState<string>(DEFAULT_SUBJECT_ID);
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);
  const [selectedMode, setSelectedMode] = useState<Mode | null>(null);
  const [showNotice, setShowNotice] = useState(false);

  const subject = getSubject(subjectId);
  const availableWeeks = getSubjectWeeks(subject);
  const isExam = selectedMode === 'exam';

  useEffect(() => {
    const resolved = resolveSubjectId(searchParams.get('subject'));
    setSubjectId(resolved);
    const weeks = getSubjectWeeks(getSubject(resolved));
    const weeksParam = searchParams.get('weeks');
    if (weeksParam) {
      setSelectedWeeks(weeksParam.split(',').map(Number).filter(w => weeks.includes(w)));
    }
    try {
      if (!window.localStorage.getItem(NOTICE_KEY)) setShowNotice(true);
    } catch {
      setShowNotice(true);
    }
  }, [searchParams]);

  const dismissNotice = () => {
    setShowNotice(false);
    try {
      window.localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      // storage unavailable — notice will simply show again
    }
  };

  const handleSelectSubject = (id: string) => {
    if (id === subjectId) return;
    const available = getSubjectWeeks(getSubject(id));
    setSubjectId(id);
    storeSubjectId(id);
    setSelectedWeeks(prev => prev.filter(w => available.includes(w)));
  };

  const toggleWeek = (week: number) => {
    if (isExam) return;
    setSelectedWeeks(prev =>
      prev.includes(week) ? prev.filter(w => w !== week) : [...prev, week].sort((a, b) => a - b)
    );
  };

  const handleSelectMode = (mode: Mode) => {
    if (mode === 'exam') setSelectedWeeks([]);
    setSelectedMode(mode);
  };

  const handleStart = () => {
    if (!selectedMode || !subjectId) return;
    const params = new URLSearchParams();
    params.set('subject', subjectId);
    if (selectedMode !== 'exam' && selectedWeeks.length > 0) {
      params.set('weeks', selectedWeeks.join(','));
    }
    window.location.href = `/${selectedMode}?${params.toString()}`;
  };

  const questionCount = isExam
    ? Math.min(75, subject.questions.length)
    : selectedWeeks.length > 0
      ? subject.questions.filter(q => selectedWeeks.includes(q.week)).length
      : subject.questions.length;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <h1 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Set up your session</h1>
        <p className="mt-2 text-sm text-zinc-400">Pick a course, a mode and the weeks you want to cover. Good luck with your exams!</p>
      </div>

      {showNotice && (
        <div
          role="status"
          className="mb-4 flex items-center gap-3 rounded-2xl border border-orange-500/25 bg-orange-500/[0.07] px-4 py-3"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-orange-500/15 text-orange-300">
            <Megaphone className="size-4" />
          </span>
          <p className="flex-1 text-sm leading-relaxed text-orange-100/90">
            Week 12 has been updated, thanks for your feedback!
          </p>
          <button
            type="button"
            onClick={dismissNotice}
            aria-label="Dismiss notice"
            className="grid size-7 place-items-center rounded-full text-orange-200/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      <div className="space-y-3">
        <Step n={1} title="Course">
          <CourseSelect subjects={subjects} value={subjectId} onChange={handleSelectSubject} />
        </Step>

        <Step n={2} title="Mode">
          <div role="radiogroup" aria-label="Mode" className="grid grid-cols-3 gap-2">
            {modes.map(m => {
              const active = selectedMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleSelectMode(m.id)}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all sm:p-4 ${
                    active ? m.tone : 'border-white/[0.08] text-zinc-400 hover:border-white/20 hover:bg-white/[0.03]'
                  }`}
                >
                  <m.icon className="size-5" />
                  <span className={`mt-3 text-sm font-medium ${active ? '' : 'text-white'}`}>{m.title}</span>
                  <span className="mt-0.5 text-[11px] leading-snug text-zinc-500 sm:text-xs">{m.blurb}</span>
                </button>
              );
            })}
          </div>
        </Step>

        <Step
          n={3}
          title="Weeks"
          dim={isExam}
          aside={
            !isExam && (
              <div className="flex items-center gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedWeeks(availableWeeks)}
                  className="rounded-full px-2.5 py-1 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWeeks([])}
                  className="rounded-full px-2.5 py-1 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Clear
                </button>
              </div>
            )
          }
        >
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {availableWeeks.map(week => {
              const on = selectedWeeks.includes(week);
              return (
                <button
                  key={week}
                  type="button"
                  onClick={() => toggleWeek(week)}
                  disabled={isExam}
                  aria-pressed={on}
                  className={`h-10 rounded-lg border font-mono text-sm transition-all disabled:cursor-not-allowed ${
                    on
                      ? 'border-orange-500/60 bg-orange-500 text-white shadow-[0_4px_16px_-4px_rgba(249,115,22,0.6)]'
                      : 'border-white/[0.08] text-zinc-400 hover:border-white/20 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {week}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            {isExam
              ? 'Exam mode draws from every week.'
              : selectedWeeks.length === 0
                ? 'No weeks selected, so every week is included.'
                : `${selectedWeeks.length} week${selectedWeeks.length > 1 ? 's' : ''} selected.`}
          </p>
        </Step>
      </div>

      <div className="sticky bottom-4 z-30 mt-6">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-zinc-950/80 p-1.5 pl-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <div className="min-w-0 flex-1 text-xs">
            <p className="truncate font-medium text-white">
              {selectedMode ? `${modes.find(m => m.id === selectedMode)!.title} mode` : 'Choose a mode'}
            </p>
            <p className="truncate text-zinc-500">{questionCount} questions</p>
          </div>
          <PrimaryButton onClick={handleStart} disabled={!selectedMode} className="group h-11 px-6 text-sm">
            Start
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <AppShell>
        <PracticeContent />
      </AppShell>
    </Suspense>
  );
}
