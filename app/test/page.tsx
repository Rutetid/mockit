'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppShell, PageLoading } from '@/components/app-shell';
import { GradedQuiz } from '@/components/quiz/graded-quiz';
import { resolveSubjectId, getSubject } from '@/lib/subjects';
import type { Question } from '@/lib/types';
import { shuffleArray } from '@/lib/utils';

function TestContent() {
  const searchParams = useSearchParams();
  const subject = getSubject(resolveSubjectId(searchParams.get('subject')));
  const [questions, setQuestions] = useState<Question[] | null>(null);

  // Shuffle on the client only, so server and client markup match.
  useEffect(() => {
    const s = getSubject(resolveSubjectId(searchParams.get('subject')));
    const weeksParam = searchParams.get('weeks');
    const weeks = weeksParam ? weeksParam.split(',').map(Number) : null;
    setQuestions(shuffleArray(weeks ? s.questions.filter(q => weeks.includes(q.week)) : s.questions));
  }, [searchParams]);

  return (
    <AppShell glow={false}>
      {questions && (
        <GradedQuiz key={searchParams.toString()} mode="test" subjectTitle={subject.title} questions={questions} />
      )}
    </AppShell>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <TestContent />
    </Suspense>
  );
}
