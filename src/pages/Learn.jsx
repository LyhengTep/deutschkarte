import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  ArrowLeftRight,
  SlidersHorizontal,
} from 'lucide-react';
import { CATEGORIES, WORD_TYPES } from '../data/categories.js';
import { useVocabulary } from '../hooks/useVocabulary.js';
import { useFavorites } from '../hooks/useFavorites.js';
import Flashcard from '../components/Flashcard.jsx';
import SpeechVoiceHint from '../components/SpeechVoiceHint.jsx';

export default function Learn() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialFavorites = searchParams.get('favorites') === '1';
  const initialReview = searchParams.get('review') === '1';

  const {
    category,
    setCategory,
    wordType,
    setWordType,
    direction,
    setDirection,
    onlyFavorites,
    setOnlyFavorites,
    onlyReview,
    setOnlyReview,
    poolCount,
    currentWord,
    currentWordProgress,
    canGoPrev,
    nextWord,
    prevWord,
    markKnownAndNext,
    markPracticeAndNext,
    sessionPosition,
  } = useVocabulary({
    category: initialCategory,
    onlyFavorites: initialFavorites,
    onlyReview: initialReview,
  });

  const { isFavorite, toggleFavorite } = useFavorites();
  const [flipped, setFlipped] = useState(false);

  // Reset flip state whenever the active word changes
  useEffect(() => {
    setFlipped(false);
  }, [currentWord?.id]);

  // Desktop keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'SELECT' ||
        e.target.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextWord();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevWord();
      } else if (e.key === '1') {
        e.preventDefault();
        markPracticeAndNext();
      } else if (e.key === '2') {
        e.preventDefault();
        markKnownAndNext();
      } else if (e.key.toLowerCase() === 'f' && currentWord) {
        e.preventDefault();
        toggleFavorite(currentWord.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextWord, prevWord, markPracticeAndNext, markKnownAndNext, currentWord, toggleFavorite]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-ink sm:text-2xl">Flashcard Trainer</h1>
          <p className="text-xs text-ink-muted sm:text-sm">
            {poolCount} {poolCount === 1 ? 'card' : 'cards'} in selection · Card #{sessionPosition}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'de-en' ? 'en-de' : 'de-en'))}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-card transition-colors hover:bg-slate-50"
        >
          <ArrowLeftRight className="h-4 w-4 text-brand" />
          <span>{direction === 'de-en' ? 'German → English' : 'English → German'}</span>
        </button>
      </div>

      <SpeechVoiceHint />

      {/* Filters */}
      <div className="rounded-2xl border border-surface-border bg-surface p-3.5 sm:p-4 shadow-card">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filter:</span>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[40px] flex-1 sm:flex-none rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={wordType}
            onChange={(e) => setWordType(e.target.value)}
            className="min-h-[40px] flex-1 sm:flex-none rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
            aria-label="Filter by word type"
          >
            {WORD_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
              onlyFavorites
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-surface-border bg-canvas text-ink-muted hover:text-ink'
            }`}
          >
            Favorites Only
          </button>

          <button
            type="button"
            onClick={() => setOnlyReview((v) => !v)}
            className={`min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
              onlyReview
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-surface-border bg-canvas text-ink-muted hover:text-ink'
            }`}
          >
            Needs Review
          </button>
        </div>
      </div>

      {/* Flashcard Stage */}
      {!currentWord ? (
        <div className="mx-auto max-w-[650px] rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
          <p className="text-base font-semibold text-ink">No matching flashcards</p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your active filters or adding more words to Favorites.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setWordType('all');
              setOnlyFavorites(false);
              setOnlyReview(false);
            }}
            className="mt-4 min-h-[44px] rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <Flashcard
            word={currentWord}
            flipped={flipped}
            onFlip={() => setFlipped((f) => !f)}
            direction={direction}
            isFavorite={isFavorite(currentWord.id)}
            onToggleFavorite={toggleFavorite}
            progressStatus={currentWordProgress?.status}
            onSwipeKnown={markKnownAndNext}
            onSwipePractice={markPracticeAndNext}
          />

          {/* Primary one-handed mobile + desktop learning actions directly below card */}
          <div className="mx-auto max-w-[650px] space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={markPracticeAndNext}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Need Practice</span>
              </button>

              <button
                type="button"
                onClick={markKnownAndNext}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>Known</span>
              </button>

              <button
                type="button"
                onClick={nextWord}
                className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface px-4 py-3 text-sm font-semibold text-ink shadow-card transition-colors hover:bg-slate-50 sm:col-span-1"
              >
                <span>Next Word</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={prevWord}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous Word</span>
              </button>

              <p className="hidden text-[11px] text-ink-muted lg:block">
                Shortcuts: <kbd className="rounded bg-slate-200 px-1.5 py-0.5">Space</kbd> Flip ·{' '}
                <kbd className="rounded bg-slate-200 px-1.5 py-0.5">1</kbd> Practice ·{' '}
                <kbd className="rounded bg-slate-200 px-1.5 py-0.5">2</kbd> Known ·{' '}
                <kbd className="rounded bg-slate-200 px-1.5 py-0.5">→</kbd> Next
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
