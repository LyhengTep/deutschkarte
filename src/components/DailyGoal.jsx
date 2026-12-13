import { useState } from 'react';
import { Target, Check, Pencil } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

export default function DailyGoal({ studiedToday, dailyGoal, onUpdateGoal }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(dailyGoal));

  const reached = studiedToday >= dailyGoal;

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateGoal(draft);
    setEditing(false);
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              reached ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-light text-brand'
            }`}
          >
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink">Daily Learning Goal</h2>
            <p className="text-xs text-ink-muted">
              {reached
                ? 'Goal reached for today — gut gemacht!'
                : `${Math.max(0, dailyGoal - studiedToday)} more words to reach today’s goal`}
            </p>
          </div>
        </div>

        {!editing ? (
          <button
            type="button"
            onClick={() => {
              setDraft(String(dailyGoal));
              setEditing(true);
            }}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-ink-muted hover:bg-slate-100 hover:text-ink"
            aria-label="Edit daily goal"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        ) : (
          <form onSubmit={handleSave} className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={200}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-16 rounded-lg border border-surface-border px-2 py-1 text-center text-sm font-semibold text-ink focus:border-brand focus:outline-none"
              aria-label="Daily goal target"
            />
            <button
              type="submit"
              className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg bg-brand text-white hover:bg-brand-hover"
              aria-label="Save daily goal"
            >
              <Check className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>

      <div className="mt-4">
        <ProgressBar
          value={studiedToday}
          max={dailyGoal}
          label={`${studiedToday} / ${dailyGoal} words today`}
          sublabel={`${Math.min(100, Math.round((studiedToday / dailyGoal) * 100))}%`}
          colorClass={reached ? 'bg-emerald-500' : 'bg-brand'}
        />
      </div>
    </div>
  );
}
