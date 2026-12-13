import { CATEGORY_MAP, REDEMITTEL_GROUPS } from '../data/categories.js';

const REDEMITTEL_MAP = Object.fromEntries(REDEMITTEL_GROUPS.map((g) => [g.id, g]));

export default function WordDetails({ word, compact = false }) {
  if (!word) return null;

  const categoryInfo = CATEGORY_MAP[word.category];

  return (
    <div className={`w-full space-y-2.5 text-left ${compact ? 'text-xs' : 'text-sm'}`}>
      {word.type === 'noun' && (
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-canvas p-3">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Article
            </span>
            <span className="font-semibold text-ink">{word.article}</span>
          </div>
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Plural
            </span>
            <span className="font-semibold text-ink">
              {word.plural === '— (sg.)' ? 'Singular only' : `die ${word.plural}`}
            </span>
          </div>
        </div>
      )}

      {word.type === 'verb' && (
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-canvas p-3 sm:grid-cols-3">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Präteritum
            </span>
            <span className="font-semibold text-ink">{word.prateritum}</span>
          </div>
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Partizip II
            </span>
            <span className="font-semibold text-ink">
              {word.auxiliary} {word.partizipII}
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Type
            </span>
            <span className="font-semibold text-ink">
              {word.reflexive ? 'Reflexive' : 'Non-reflexive'}
            </span>
          </div>
        </div>
      )}

      {word.type === 'adjective' && (
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-canvas p-3">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Comparative
            </span>
            <span className="font-semibold text-ink">{word.comparative}</span>
          </div>
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Superlative
            </span>
            <span className="font-semibold text-ink">{word.superlative}</span>
          </div>
        </div>
      )}

      {word.type === 'expression' && word.usage && (
        <div className="rounded-xl bg-canvas p-3">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-muted">
            Usage Context
          </span>
          <span className="font-semibold text-ink">
            {REDEMITTEL_MAP[word.usage]?.label || word.usage}
            {REDEMITTEL_MAP[word.usage]?.english
              ? ` (${REDEMITTEL_MAP[word.usage].english})`
              : ''}
          </span>
        </div>
      )}

      <div className="rounded-xl border border-surface-border bg-white p-3">
        <p className="font-medium leading-relaxed text-ink">&ldquo;{word.example}&rdquo;</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{word.exampleEnglish}</p>
      </div>

      {categoryInfo && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            {categoryInfo.name}
          </span>
          {Array.isArray(word.tags) &&
            word.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-brand-light px-2 py-0.5 text-[11px] font-medium text-brand"
              >
                #{tag}
              </span>
            ))}
        </div>
      )}
    </div>
  );
}
