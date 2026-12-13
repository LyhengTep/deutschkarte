import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

export default function QuizCard({
  questions,
  currentIndex,
  selectedOption,
  score,
  isFinished,
  onSelectOption,
  onNext,
  onRestart,
}) {
  if (!questions || questions.length === 0) {
    return (
      <div className="rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
        <p className="text-sm text-ink-muted">No questions available for the selected filter.</p>
      </div>
    );
  }

  if (isFinished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-surface-border bg-surface p-6 sm:p-8 text-center shadow-card">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-2xl font-bold text-brand">
          {pct}%
        </div>
        <h2 className="mt-4 text-xl font-bold text-ink">Quiz Complete!</h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          You answered <span className="font-semibold text-ink">{score}</span> out of{' '}
          <span className="font-semibold text-ink">{questions.length}</span> questions correctly.
        </p>

        <div className="mt-6">
          <ProgressBar
            value={score}
            max={questions.length}
            colorClass={pct >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}
          />
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Start New Quiz</span>
        </button>
      </div>
    );
  }

  const current = questions[currentIndex];
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === current.correct;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
        <ProgressBar
          value={currentIndex + (answered ? 1 : 0)}
          max={questions.length}
          label={`Question ${currentIndex + 1} of ${questions.length}`}
          sublabel={`Score: ${score}`}
        />
      </div>

      <div className="rounded-2xl border border-surface-border bg-surface p-5 sm:p-7 shadow-card">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
            {current.modeLabel}
          </span>
          {current.hint && (
            <span className="text-xs font-medium text-ink-muted">{current.hint}</span>
          )}
        </div>

        <h3 className="german-word-wrap text-lg font-bold leading-snug text-ink sm:text-xl">
          {current.prompt}
        </h3>
        {current.subPrompt && (
          <p className="mt-1.5 text-sm text-ink-muted">{current.subPrompt}</p>
        )}

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {current.options.map((option) => {
            const isSelected = selectedOption === option;
            const isRightOption = option === current.correct;

            let btnStyle =
              'border-surface-border bg-white text-ink hover:border-brand hover:bg-brand-light/40';
            if (answered) {
              if (isRightOption) {
                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
              } else if (isSelected && !isRightOption) {
                btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
              } else {
                btnStyle = 'border-surface-border bg-slate-50 text-ink-muted opacity-75';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => onSelectOption(option)}
                className={`flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${btnStyle}`}
              >
                <span className="german-word-wrap">{option}</span>
                {answered && isRightOption && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {answered && isSelected && !isRightOption && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                : 'border-rose-200 bg-rose-50/70 text-rose-950'
            }`}
          >
            <p className="text-sm font-semibold">
              {isCorrect ? 'Richtig! Well done.' : `Correct answer: ${current.correct}`}
            </p>
            {current.explanation && (
              <p className="mt-1 text-xs leading-relaxed opacity-90">{current.explanation}</p>
            )}

            <button
              type="button"
              onClick={onNext}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:w-auto"
            >
              <span>{currentIndex + 1 >= questions.length ? 'See Results' : 'Next Question'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
