import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  HelpCircle,
  Flame,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  GraduationCap,
  Heart,
} from 'lucide-react';
import { ALL_VOCABULARY } from '../data/vocabulary.js';
import { CATEGORY_MAP } from '../data/categories.js';
import { useProgress } from '../hooks/useProgress.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { getTodayKey } from '../utils/storage.js';
import DailyGoal from '../components/DailyGoal.jsx';
import CategoryCard from '../components/CategoryCard.jsx';

function getWordOfTheDay() {
  const key = getTodayKey();
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return ALL_VOCABULARY[hash % ALL_VOCABULARY.length];
}

export default function Home() {
  const {
    dailyGoal,
    studiedToday,
    totalWords,
    totalStudiedWords,
    knownWords,
    dueWords,
    streak,
    categoryProgress,
    recentWords,
    recommendedReviewWords,
    setDailyGoal,
  } = useProgress();
  const { isFavorite, toggleFavorite } = useFavorites();

  const wordOfTheDay = useMemo(() => getWordOfTheDay(), []);

  return (
    <div className="space-y-6">
      {/* Hero Greeting */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-surface-border bg-surface p-5 sm:p-7 shadow-card md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
            <Sparkles className="h-3.5 w-3.5" />
            telc Deutsch B1 Preparation
          </span>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Guten Tag!
          </h1>
          <p className="mt-1 text-sm text-ink-muted sm:text-base">
            Bereit, Deutsch zu lernen? Practice {totalWords} curated B1 words in context.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row md:shrink-0">
          <Link
            to="/learn"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-hover"
          >
            <BookOpen className="h-4 w-4" />
            <span>Start Learning</span>
          </Link>
          <Link
            to="/quiz"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-50"
          >
            <HelpCircle className="h-4 w-4 text-brand" />
            <span>Start Quiz</span>
          </Link>
        </div>
      </section>

      {/* Daily Goal + Quick Stats */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <DailyGoal
            studiedToday={studiedToday}
            dailyGoal={dailyGoal}
            onUpdateGoal={setDailyGoal}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-2">
          <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              <Flame className="h-4 w-4 text-amber-500" />
              <span>Streak</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-ink">
              {streak} <span className="text-sm font-medium text-ink-muted">d</span>
            </p>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              <BookOpen className="h-4 w-4 text-brand" />
              <span>Studied</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-ink">
              {totalStudiedWords}
              <span className="text-sm font-medium text-ink-muted">/{totalWords}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Known</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-ink">{knownWords}</p>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              <RotateCcw className="h-4 w-4 text-sky-600" />
              <span>To Review</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-ink">{dueWords}</p>
          </div>
        </div>
      </section>

      {/* Word of the Day + Exam Practice Banner */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {wordOfTheDay && (
          <div className="flex flex-col justify-between rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Word of the Day
                </span>
                <button
                  type="button"
                  onClick={() => toggleFavorite(wordOfTheDay.id)}
                  className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl transition-colors ${
                    isFavorite(wordOfTheDay.id)
                      ? 'text-rose-500 hover:bg-rose-50'
                      : 'text-ink-muted hover:bg-slate-100'
                  }`}
                  aria-label="Toggle favorite for word of the day"
                >
                  <Heart
                    className={`h-4 w-4 ${isFavorite(wordOfTheDay.id) ? 'fill-current' : ''}`}
                  />
                </button>
              </div>
              <h2 className="german-word-wrap mt-2 text-xl font-bold text-ink">
                {wordOfTheDay.type === 'noun'
                  ? `${wordOfTheDay.article} ${wordOfTheDay.word}`
                  : wordOfTheDay.word}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-ink-muted">{wordOfTheDay.english}</p>
              <p className="mt-3 rounded-xl bg-canvas p-3 text-xs leading-relaxed text-ink">
                &ldquo;{wordOfTheDay.example}&rdquo;
                <span className="mt-1 block text-ink-muted">{wordOfTheDay.exampleEnglish}</span>
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-light/40 p-5 shadow-card">
          <div>
            <div className="flex items-center gap-2 text-brand">
              <GraduationCap className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                telc Deutsch B1 Skills
              </span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-ink">
              Exam Practice &amp; Redemittel
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Train Lesen, Hören, Schreiben, Sprechen, Sprachbausteine, and essential B1 expressions.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to="/exam"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Open Exam Practice
            </Link>
            <Link
              to="/redemittel"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-brand-border bg-white px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand-light"
            >
              Browse Redemittel
            </Link>
            <Link
              to="/quiz?mode=articles"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-slate-50"
            >
              Der / Die / Das
            </Link>
          </div>
        </div>
      </section>

      {/* Recommended Review & Recently Studied */}
      {(recommendedReviewWords.length > 0 || recentWords.length > 0) && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {recommendedReviewWords.length > 0 && (
            <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">Recommended to Review</h2>
                <Link to="/learn?review=1" className="text-xs font-semibold text-brand hover:underline">
                  Review all
                </Link>
              </div>
              <ul className="mt-3 divide-y divide-surface-border">
                {recommendedReviewWords.slice(0, 4).map((w) => (
                  <li key={w.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <span className="font-medium text-ink">
                      {w.type === 'noun' ? `${w.article} ${w.word}` : w.word}
                    </span>
                    <span className="text-xs text-ink-muted">{w.english}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {recentWords.length > 0 && (
            <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">Recently Studied</h2>
                <span className="text-xs text-ink-muted">Last {Math.min(4, recentWords.length)}</span>
              </div>
              <ul className="mt-3 divide-y divide-surface-border">
                {recentWords.slice(0, 4).map((w) => (
                  <li key={w.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <div>
                      <span className="font-medium text-ink">
                        {w.type === 'noun' ? `${w.article} ${w.word}` : w.word}
                      </span>
                      <span className="ml-2 text-[11px] text-ink-muted">
                        {CATEGORY_MAP[w.category]?.name}
                      </span>
                    </div>
                    <span className="text-xs text-ink-muted">{w.english}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Categories Overview */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Vocabulary Categories</h2>
          <span className="text-xs text-ink-muted">{categoryProgress.length} topics</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryProgress.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>
    </div>
  );
}
