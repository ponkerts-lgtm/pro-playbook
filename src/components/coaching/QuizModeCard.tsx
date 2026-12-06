import { useEffect, useState } from 'react';
import type { QuizQuestion, QuizScore } from '../../types/playbook';
import { ArrowRightIcon, Badge, Button, CloseIcon } from '../ui';

function getOptionClassName(option: string, selected: string | null, correctOption: string): string {
  if (selected === null) {
    return 'bg-subtle border-hairline text-ink hover:bg-active hover:border-accent/45 hover:shadow-panel';
  }
  if (option === correctOption) {
    return 'bg-success-soft border-success/50 text-ink font-semibold shadow-panel';
  }
  if (option === selected) {
    return 'bg-defense-soft border-defense/50 text-defense-ink';
  }
  return 'bg-subtle border-hairline text-ink-secondary';
}

export interface QuizModeCardProps {
  quiz: QuizQuestion | null;
  revealed: boolean;
  score: QuizScore;
  onAnswer: (isCorrect: boolean, answerStepIndex: number) => void;
  onNextQuestion: () => void;
  onExitQuiz: () => void;
}

export function QuizModeCard({
  quiz,
  revealed,
  score,
  onAnswer,
  onNextQuestion,
  onExitQuiz,
}: QuizModeCardProps) {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!revealed) {
      setSelected(null);
    }
  }, [revealed, quiz?.promptStepIndex, quiz?.correctOption]);

  if (!quiz) {
    return (
      <section className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Badge tone="offense">Read &amp; React Quiz</Badge>
          <button
            type="button"
            onClick={onExitQuiz}
            aria-label="Exit quiz"
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[13px] text-ink-secondary leading-relaxed">
          This play needs at least two steps to run a read-and-react quiz.
        </p>
        <Button variant="secondary" size="sm" onClick={onExitQuiz}>
          Return to Coaching Notes
        </Button>
      </section>
    );
  }

  const isAnswered = selected !== null;
  const isCorrect = selected === quiz.correctOption;

  const handleSelect = (opt: string) => {
    if (isAnswered) return;
    setSelected(opt);
    onAnswer(opt === quiz.correctOption, quiz.answerStepIndex);
  };

  return (
    <section className="p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge tone="offense">Read &amp; React Quiz</Badge>
          <span className="text-xs font-medium text-ink-muted tabular-nums">
            Score {score.correct}/{score.total}
          </span>
        </div>

        <button
          type="button"
          onClick={onExitQuiz}
          aria-label="Exit quiz"
          title="Exit Quiz"
          className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold tracking-tight text-ink leading-snug">
          {quiz.promptTitle}
        </h3>
        <p className="text-xs text-ink-muted mt-1">
          Inspect the spacing on the court and select the next read.
        </p>
      </div>

      <div className="space-y-2">
        {quiz.options.map((opt, idx) => (
          <button
            key={opt}
            type="button"
            disabled={isAnswered}
            onClick={() => handleSelect(opt)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[13px] transition-colors flex items-start gap-2.5 ${getOptionClassName(
              opt,
              selected,
              quiz.correctOption
            )}`}
          >
            <span className="w-5 h-5 rounded-full bg-panel text-ink-secondary text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="leading-snug">{opt}</span>
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="rounded-xl bg-subtle p-4 space-y-3">
          <div
            className={`text-xs font-semibold ${
              isCorrect ? 'text-success' : 'text-defense-ink'
            }`}
          >
            {isCorrect ? 'Correct read' : `Best read: ${quiz.correctOption}`}
          </div>
          {quiz.explanation && (
            <p className="text-[13px] text-ink-secondary leading-relaxed">{quiz.explanation}</p>
          )}
          <div className="flex items-center justify-between pt-1">
            <Button variant="primary" size="sm" onClick={onNextQuestion}>
              <span>Next Question</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onExitQuiz}>
              Exit Quiz
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
