'use client';

import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { QuestionCard } from './question-card';
import { QuizHeader, PrimaryButton } from './quiz-header';
import { ResultsView } from './results-view';
import { ScrollTop } from './scroll-top';
import { SubmitDialog } from './submit-dialog';
import type { Question } from '@/lib/types';
import { shuffleArray, shuffleOptions, type ShuffledOption } from '@/lib/utils';

interface AnsweredQuestion {
  question: Question;
  selectedAnswer: number | null;
  shuffledOptions: ShuffledOption[];
}

function toAnswers(questions: Question[]): AnsweredQuestion[] {
  return questions.map(q => ({
    question: q,
    selectedAnswer: null,
    shuffledOptions: shuffleOptions(q.options, q.correctAnswer, q.noShuffle),
  }));
}

/**
 * Answer-everything-then-submit quiz used by Test and Exam modes.
 * `questions` should already be shuffled/selected by the caller.
 */
export function GradedQuiz({
  mode,
  subjectTitle,
  questions,
}: {
  mode: 'test' | 'exam';
  subjectTitle: string;
  questions: Question[];
}) {
  const [answers, setAnswers] = useState<AnsweredQuestion[]>(() => toAnswers(questions));
  const [submitted, setSubmitted] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (submitted) window.scrollTo(0, 0);
  }, [submitted]);

  const answeredCount = answers.filter(a => a.selectedAnswer !== null).length;

  const select = (qi: number, oi: number) =>
    setAnswers(prev => prev.map((a, i) => (i === qi ? { ...a, selectedAnswer: oi } : a)));

  const handleSubmit = () => {
    if (answeredCount < answers.length) setConfirmOpen(true);
    else setSubmitted(true);
  };

  const restart = (qs: Question[]) => {
    setAnswers(toAnswers(shuffleArray(qs)));
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <ResultsView
        title={mode === 'exam' ? 'Mock exam complete' : 'Test complete'}
        subjectTitle={subjectTitle}
        items={answers}
        onRetry={() => restart(answers.map(a => a.question))}
        onRetryWrong={() =>
          restart(
            answers
              .filter(a => a.selectedAnswer === null || !a.shuffledOptions[a.selectedAnswer].isCorrect)
              .map(a => a.question)
          )
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <QuizHeader
        mode={mode}
        subjectTitle={subjectTitle}
        answered={answeredCount}
        total={answers.length}
        action={
          <PrimaryButton onClick={handleSubmit} className="h-9 px-4 text-sm">
            Submit
          </PrimaryButton>
        }
      />

      <SubmitDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        answered={answeredCount}
        total={answers.length}
        onConfirm={() => {
          setConfirmOpen(false);
          setSubmitted(true);
        }}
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
            onSelect={oi => select(i, oi)}
          />
        ))}
      </div>

      <div className="sticky bottom-4 mt-6">
        <PrimaryButton onClick={handleSubmit} className="h-12 w-full text-[15px]">
          <Send className="size-4" />
          Submit {mode} · {answeredCount}/{answers.length}
        </PrimaryButton>
      </div>
      <ScrollTop />
    </div>
  );
}
