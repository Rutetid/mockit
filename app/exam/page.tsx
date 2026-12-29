'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Layers, ListChecks, Shuffle } from 'lucide-react';
import { AppShell, PageLoading } from '@/components/app-shell';
import { GradedQuiz } from '@/components/quiz/graded-quiz';
import { PrimaryButton } from '@/components/quiz/quiz-header';
import { resolveSubjectId, getSubject, getSubjectWeeks } from '@/lib/subjects';
import type { Question } from '@/lib/types';
import { shuffleArray } from '@/lib/utils';

const EXAM_SIZE = 75;

function ExamContent() {
  const searchParams = useSearchParams();
  const subject = getSubject(resolveSubjectId(searchParams.get('subject')));
  const [questions, setQuestions] = useState<Question[] | null>(null);

  if (questions) {
    return (
      <AppShell glow={false}>
        <GradedQuiz mode="exam" subjectTitle={subject.title} questions={questions} />
      </AppShell>
    );
  }

  const weeks = getSubjectWeeks(subject);
  const count = Math.min(EXAM_SIZE, subject.questions.length);
  const facts = [
    { icon: ListChecks, label: `${count} questions`, sub: 'Submit once at the end' },
    { icon: Layers, label: `Weeks ${weeks[0]}–${weeks[weeks.length - 1]}`, sub: 'Drawn from every week' },
    { icon: Shuffle, label: 'Fresh every time', sub: 'Questions and options shuffled' },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <Link href="/practice" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white">
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <div className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 text-center sm:p-10">
          <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
              <span className="size-1.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.9)]" />
              Exam mode
            </span>
            <h1 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Ready for a full mock exam?
            </h1>
            <p className="mt-2 text-sm text-zinc-400">{subject.title}</p>

            <div className="my-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-7xl font-semibold tracking-tighter text-transparent sm:text-8xl">
              {count}
            </div>

            <div className="grid gap-2 text-left sm:grid-cols-3">
              {facts.map(f => (
                <div key={f.label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <f.icon className="size-4 text-orange-300" />
                  <p className="mt-2 text-sm font-medium text-white">{f.label}</p>
                  <p className="text-xs text-zinc-500">{f.sub}</p>
                </div>
              ))}
            </div>

            <PrimaryButton
              onClick={() => setQuestions(shuffleArray(subject.questions).slice(0, EXAM_SIZE))}
              className="group mt-8 h-12 w-full text-[15px]"
            >
              Start exam
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </PrimaryButton>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <ExamContent />
    </Suspense>
  );
}
