import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, BookOpen, Volume2 } from 'lucide-react';
import { EXPRESSIONS } from '../data/vocabulary.js';
import { REDEMITTEL_GROUPS } from '../data/categories.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { isSpeechSupported, speakGerman } from '../utils/speech.js';
import SpeechVoiceHint from '../components/SpeechVoiceHint.jsx';

export default function Redemittel() {
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const { isFavorite, toggleFavorite } = useFavorites();

  const canSpeak = isSpeechSupported();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPRESSIONS.filter((exp) => {
      if (group !== 'all' && exp.usage !== group) return false;
      if (!q) return true;
      return (
        exp.word.toLowerCase().includes(q) ||
        exp.english.toLowerCase().includes(q) ||
        exp.example.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-ink sm:text-2xl">Redemittel</h1>
          <p className="text-xs text-ink-muted sm:text-sm">
            Essential B1 expressions for speaking, discussions, and formal/informal emails.
          </p>
        </div>

        <Link
          to="/learn?category=redemittel"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <BookOpen className="h-4 w-4" />
          <span>Practice as Flashcards</span>
        </Link>
      </div>

      <SpeechVoiceHint />

      {/* Search + Group Filter */}
      <div className="space-y-3 rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search expressions in German or English..."
            className="min-h-[42px] w-full rounded-xl border border-surface-border bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none"
            aria-label="Search Redemittel"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setGroup('all')}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
              group === 'all'
                ? 'bg-brand text-white'
                : 'bg-canvas text-ink-muted hover:bg-slate-100 hover:text-ink'
            }`}
          >
            All ({EXPRESSIONS.length})
          </button>
          {REDEMITTEL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                group === g.id
                  ? 'bg-brand text-white'
                  : 'bg-canvas text-ink-muted hover:bg-slate-100 hover:text-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Expressions Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-surface-border bg-surface p-8 text-center shadow-card">
          <p className="text-sm text-ink-muted">No expressions match your filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((exp) => {
            const fav = isFavorite(exp.id);
            const groupInfo = REDEMITTEL_GROUPS.find((g) => g.id === exp.usage);

            return (
              <div
                key={exp.id}
                className="flex flex-col justify-between rounded-2xl border border-surface-border bg-surface p-4 shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-md bg-brand-light px-2 py-0.5 text-[11px] font-semibold text-brand">
                      {groupInfo?.label || exp.usage}
                    </span>
                    <div className="flex items-center gap-1">
                      {canSpeak && (
                        <button
                          type="button"
                          onClick={() => speakGerman(exp.word)}
                          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-ink-muted hover:bg-slate-100 hover:text-ink"
                          aria-label={`Pronounce ${exp.word}`}
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(exp.id)}
                        className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg ${
                          fav ? 'text-rose-500 hover:bg-rose-50' : 'text-ink-muted hover:bg-slate-100'
                        }`}
                        aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <h3 className="german-word-wrap mt-2 text-base font-bold text-ink">{exp.word}</h3>
                  <p className="mt-0.5 text-sm font-medium text-ink-muted">{exp.english}</p>
                </div>

                <div className="mt-3 rounded-xl bg-canvas p-3 text-xs">
                  <p className="font-medium text-ink">&ldquo;{exp.example}&rdquo;</p>
                  <p className="mt-1 text-ink-muted">{exp.exampleEnglish}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
