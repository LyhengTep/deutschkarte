import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, BookOpen, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { WORD_TYPES } from '../data/categories.js';
import { useFavorites } from '../hooks/useFavorites.js';
import WordDetails from '../components/WordDetails.jsx';

export default function Favorites() {
  const { favoriteWords, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return favoriteWords.filter((w) => {
      if (typeFilter !== 'all' && w.type !== typeFilter) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.english.toLowerCase().includes(q) ||
        w.example.toLowerCase().includes(q)
      );
    });
  }, [favoriteWords, query, typeFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-ink sm:text-2xl">Favorites</h1>
          <p className="text-xs text-ink-muted sm:text-sm">
            {favoriteWords.length} saved {favoriteWords.length === 1 ? 'word' : 'words'} for focused practice.
          </p>
        </div>

        {favoriteWords.length > 0 && (
          <Link
            to="/learn?favorites=1"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <BookOpen className="h-4 w-4" />
            <span>Practice Favorites</span>
          </Link>
        )}
      </div>

      {favoriteWords.length === 0 ? (
        <div className="rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-base font-semibold text-ink">No favorites saved yet</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Tap the heart icon on any flashcard or Redemittel expression to save it here.
          </p>
          <Link
            to="/learn"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Explore Flashcards
          </Link>
        </div>
      ) : (
        <>
          {/* Search & Filter */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-surface-border bg-surface p-3.5 shadow-card sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search German or English..."
                className="min-h-[42px] w-full rounded-xl border border-surface-border bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none"
                aria-label="Search favorites"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="min-h-[42px] rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
              aria-label="Filter favorites by type"
            >
              {WORD_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
              <p className="text-sm text-ink-muted">No favorites match &ldquo;{query}&rdquo;.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((word) => {
                const isExpanded = expandedId === word.id;
                const displayGerman =
                  word.type === 'noun' ? `${word.article} ${word.word}` : word.word;

                return (
                  <div
                    key={word.id}
                    className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : word.id)}
                        className="flex flex-1 items-start justify-between gap-2 text-left"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="german-word-wrap text-base font-bold text-ink">
                              {displayGerman}
                            </span>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-ink-muted">
                              {word.type}
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm text-ink-muted">{word.english}</p>
                        </div>
                        <span className="mt-1 text-ink-muted">
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(word.id)}
                        className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Remove ${word.word} from favorites`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-3 border-t border-surface-border pt-3">
                        <WordDetails word={word} compact />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
