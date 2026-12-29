'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { AppShell, PageLoading } from '@/components/app-shell';
import { QuestionCard } from '@/components/quiz/question-card';
import { QuizHeader, PrimaryButton } from '@/components/quiz/quiz-header';
import { ResultsView } from '@/components/quiz/results-view';
import { ScrollTop } from '@/components/quiz/scroll-top';
import { resolveSubjectId, getSubject } from '@/lib/subjects';
import { Question } from '@/lib/types';
import { shuffleArray, shuffleOptions, type ShuffledOption } from '@/lib/utils';

interface AnsweredQuestion {
  question: Question;
  selectedAnswer: number | null;
  isCorrect: boolean;
  showAnswer: boolean;
  shuffledOptions: ShuffledOption[];
}

function toAnswers(questions: Question[]): AnsweredQuestion[] {
  return questions.map(q => ({
    question: q,
    selectedAnswer: null,
    isCorrect: false,
    showAnswer: false,
    shuffledOptions: shuffleOptions(q.options, q.correctAnswer, q.noShuffle),
  }));
}

function StudyContent() {
  const searchParams = useSearchParams();
  const subject = getSubject(resolveSubjectId(searchParams.get('subject')));
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (showResults) window.scrollTo(0, 0);
  }, [showResults]);

  useEffect(() => {
    const s = getSubject(resolveSubjectId(searchParams.get('subject')));
    const weeksParam = searchParams.get('weeks');
    const weeks = weeksParam ? weeksParam.split(',').map(Number) : null;
    const filtered = weeks ? s.questions.filter(q => weeks.includes(q.week)) : s.questions;
    setAnswers(toAnswers(shuffleArray(filtered)));
  }, [searchParams]);

  const handleSelectAnswer = (questionIndex: number, answerIndex: number) => {
    setAnswers(prev =>
      prev.map((a, i) =>
        i !== questionIndex
          ? a
          : { ...a, selectedAnswer: answerIndex, isCorrect: a.shuffledOptions[answerIndex].isCorrect, showAnswer: true }
      )
    );
  };

  const handleRetry = () => {
    setAnswers(toAnswers(shuffleArray(answers.map(a => a.question))));
    setShowResults(false);
  };

  const handleRetryWrong = () => {
    setAnswers(toAnswers(shuffleArray(answers.filter(a => !a.isCorrect).map(a => a.question))));
    setShowResults(false);
  };

  const answeredCount = answers.filter(a => a.showAnswer).length;
  const correctCount = answers.filter(a => a.isCorrect).length;
  const done = answers.length > 0 && answeredCount === answers.length;

  if (showResults) {
    return (
      <AppShell>
        <ResultsView
          title="Study session complete"
          subjectTitle={subject.title}
          items={answers}
          onRetry={handleRetry}
          onRetryWrong={handleRetryWrong}
        />
      </AppShell>
    );
  }

  return (
    <AppShell glow={false}>
      <div className="mx-auto max-w-2xl">
        <QuizHeader
          mode="study"
          subjectTitle={subject.title}
          answered={answeredCount}
          total={answers.length}
          action={
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-emerald-300">{correctCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">correct</div>
            </div>
          }
        />

        <div className="space-y-4">
          {answers.map((aq, i) => (
            <QuestionCard
              key={aq.question.id}
              index={i}
              week={aq.question.week}
              question={aq.question.question}
              options={aq.shuffledOptions}
              selected={aq.selectedAnswer}
              reveal={aq.showAnswer}
              onSelect={opt => handleSelectAnswer(i, opt)}
            />
          ))}
        </div>

        <div
          className={`sticky bottom-4 mt-6 transition-all duration-300 ${
            done ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <PrimaryButton onClick={() => setShowResults(true)} className="h-12 w-full text-[15px]">
            See results
            <ArrowRight className="size-4" />
          </PrimaryButton>
        </div>
      </div>
      <ScrollTop />
    </AppShell>
  );
}

export default function StudyPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <StudyContent />
    </Suspense>
  );
}
