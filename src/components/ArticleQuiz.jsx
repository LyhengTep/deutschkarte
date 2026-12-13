import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, Filter } from 'lucide-react';
import { NOUNS } from '../data/vocabulary.js';
import { CATEGORIES } from '../data/categories.js';
import { useProgress } from '../hooks/useProgress.js';
import { selectNextWord } from '../utils/randomWord.js';

const ARTICLES = [
  { id: 'der', label: 'der', hint: 'masculine', style: 'hover:border-sky-400 hover:bg-sky-50 text-sky-800' },
  { id: 'die', label: 'die', hint: 'feminine', style: 'hover:border-rose-400 hover:bg-rose-50 text-rose-800' },
  { id: 'das', label: 'das', hint: 'neuter', style: 'hover:border-emerald-400 hover:bg-emerald-50 text-emerald-800' },
];

export default function ArticleQuiz() {
  const { articleStats, articleAccuracy, recordArticleAttempt } = useProgress();
  const [category, setCategory] = useState('all');
  const [onlyDifficult, setOnlyDifficult] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [seenIds, setSeenIds] = useState([]);

  const pool = useMemo(() => {
    const difficultSet = new Set(articleStats.difficultNounIds);
    return NOUNS.filter((noun) => {
      if (category !== 'all' && noun.category !== category) return false;
      if (onlyDifficult && !difficultSet.has(noun.id)) return false;
      return true;
    });
  }, [category, onlyDifficult, articleStats.difficultNounIds]);

  const [currentNoun, setCurrentNoun] = useState(() => selectNextWord(pool));

  // Ensure currentNoun stays valid when filters change
  const activeNoun = useMemo(() => {
    if (pool.length === 0) return null;
    if (currentNoun && pool.some((n) => n.id === currentNoun.id)) return currentNoun;
    return selectNextWord(pool);
  }, [pool, currentNoun]);

  const handleSelect = (article) => {
    if (!activeNoun || selectedArticle !== null) return;
    setSelectedArticle(article);
    recordArticleAttempt(activeNoun.id, article === activeNoun.article);
  };

  const handleNext = () => {
    if (!activeNoun) return;
    const nextSeen = [...seenIds.slice(-Math.max(1, pool.length - 1)), activeNoun.id];
    setSeenIds(nextSeen);
    const next = selectNextWord(pool, {
      currentWordId: activeNoun.id,
      sessionHistory: nextSeen,
      prioritizeReview: false,
    });
    setCurrentNoun(next);
    setSelectedArticle(null);
  };

  const nounCategories = CATEGORIES.filter((c) => c.id !== 'redemittel');

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Filter & Accuracy Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-ink-muted" />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSelectedArticle(null);
            }}
            className="min-h-[40px] rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
            aria-label="Filter nouns by category"
          >
            <option value="all">All Categories ({NOUNS.length} nouns)</option>
            {nounCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setOnlyDifficult((v) => !v);
              setSelectedArticle(null);
            }}
            className={`min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
              onlyDifficult
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-surface-border bg-canvas text-ink-muted hover:text-ink'
            }`}
          >
            Difficult ({articleStats.difficultNounIds.length})
          </button>
        </div>

        <div className="text-xs font-medium text-ink-muted">
          Accuracy:{' '}
          <span className="font-bold text-ink">
            {articleStats.totalAttempts > 0 ? `${articleAccuracy}%` : '—'}
          </span>{' '}
          ({articleStats.correctAttempts}/{articleStats.totalAttempts})
        </div>
      </div>

      {/* Main Article Card */}
      {!activeNoun ? (
        <div className="rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
          <p className="text-sm font-medium text-ink">No nouns match your current filter.</p>
          <p className="mt-1 text-xs text-ink-muted">
            {onlyDifficult
              ? 'You have no difficult nouns flagged right now — great job!'
              : 'Try selecting another category.'}
          </p>
          {onlyDifficult && (
            <button
              type="button"
              onClick={() => setOnlyDifficult(false)}
              className="mt-4 min-h-[44px] rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white"
            >
              Show All Nouns
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-surface-border bg-surface p-5 sm:p-8 text-center shadow-card">
          <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Choose the correct article
          </span>

          <h2 className="german-word-wrap mt-5 text-3xl font-bold text-ink sm:text-4xl">
            ___ {activeNoun.word}
          </h2>
          <p className="mt-2 text-sm text-ink-muted">{activeNoun.english}</p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {ARTICLES.map((art) => {
              const answered = selectedArticle !== null;
              const isSelected = selectedArticle === art.id;
              const isRight = art.id === activeNoun.article;

              let cls = `border-surface-border bg-white ${art.style}`;
              if (answered) {
                if (isRight) {
                  cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if (isSelected && !isRight) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                } else {
                  cls = 'border-surface-border bg-slate-50 text-ink-muted opacity-60';
                }
              }

              return (
                <button
                  key={art.id}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(art.id)}
                  className={`flex min-h-[64px] flex-col items-center justify-center rounded-2xl border-2 px-2 py-3 transition-all ${cls}`}
                >
                  <span className="text-xl font-bold">{art.label}</span>
                  <span className="text-[11px] opacity-75">{art.hint}</span>
                </button>
              );
            })}
          </div>

          {selectedArticle !== null && (
            <div
              className={`mt-6 rounded-xl border p-4 text-left ${
                selectedArticle === activeNoun.article
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {selectedArticle === activeNoun.article ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Richtig! {activeNoun.article} {activeNoun.word}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-rose-500" />
                    <span>Correct: {activeNoun.article} {activeNoun.word}</span>
                  </>
                )}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-ink-muted">English: </span>
                  <span className="font-semibold">{activeNoun.english}</span>
                </div>
                <div>
                  <span className="text-ink-muted">Plural: </span>
                  <span className="font-semibold">
                    {activeNoun.plural === '— (sg.)'
                      ? 'Singular only'
                      : `die ${activeNoun.plural}`}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-xs italic opacity-90">&ldquo;{activeNoun.example}&rdquo;</p>

              <button
                type="button"
                onClick={handleNext}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover sm:w-auto"
              >
                <span>Next Noun</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
