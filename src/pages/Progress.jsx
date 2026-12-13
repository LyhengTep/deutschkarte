import { useMemo, useRef, useState } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Flame,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  Tags,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress.js';
import { getTodayKey } from '../utils/storage.js';
import ProgressBar from '../components/ProgressBar.jsx';

function getLast7Days(dailyActivity) {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getTodayKey(d);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    days.push({
      key,
      label,
      studied: dailyActivity[key]?.studied || 0,
    });
  }
  return days;
}

export default function Progress() {
  const {
    totalWords,
    totalStudiedWords,
    knownWords,
    learningWords,
    streak,
    quizStats,
    quizAccuracy,
    articleStats,
    articleAccuracy,
    categoryProgress,
    dailyActivity,
    dailyGoal,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgress();

  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const last7Days = useMemo(() => getLast7Days(dailyActivity), [dailyActivity]);
  const maxDayStudied = Math.max(dailyGoal, ...last7Days.map((d) => d.studied), 1);

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deutschkarte-backup-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'success', text: 'Backup exported as JSON file.' });
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importProgressJson(text);
      setFeedback({ type: 'success', text: 'Progress restored successfully!' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to import backup file.',
      });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-ink sm:text-2xl">Learning Progress</h1>
        <p className="text-xs text-ink-muted sm:text-sm">
          Stored locally in your browser. Progress does not automatically sync across devices.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <BookOpen className="h-4 w-4 text-brand" />
            <span>Words Studied</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {totalStudiedWords}
            <span className="text-sm font-medium text-ink-muted">/{totalWords}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Known Words</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">{knownWords}</p>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <Flame className="h-4 w-4 text-amber-500" />
            <span>Streak</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">{streak} days</p>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-4 shadow-card">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <HelpCircle className="h-4 w-4 text-sky-600" />
            <span>Quiz Accuracy</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {quizStats.totalQuestions > 0 ? `${quizAccuracy}%` : '—'}
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-surface-border bg-surface p-4 shadow-card sm:col-span-1">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <Tags className="h-4 w-4 text-indigo-600" />
            <span>Article Accuracy</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {articleStats.totalAttempts > 0 ? `${articleAccuracy}%` : '—'}
          </p>
        </div>
      </div>

      {/* 7-Day Activity + Status Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Last 7 Days Activity</h2>
          <p className="mt-0.5 text-xs text-ink-muted">Words reviewed per day (goal: {dailyGoal})</p>

          <div className="mt-6 flex h-36 items-end justify-between gap-2">
            {last7Days.map((day) => {
              const heightPct = Math.round((day.studied / maxDayStudied) * 100);
              return (
                <div key={day.key} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-ink-muted">{day.studied}</span>
                  <div className="flex h-24 w-full max-w-[32px] items-end overflow-hidden rounded-lg bg-slate-100">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        day.studied >= dailyGoal ? 'bg-emerald-500' : 'bg-brand'
                      }`}
                      style={{ height: `${Math.max(day.studied > 0 ? 10 : 0, heightPct)}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-ink-muted">{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Vocabulary Mastery</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Spaced repetition status across {totalWords} B1 entries
          </p>

          <div className="mt-5 space-y-4">
            <ProgressBar
              value={knownWords}
              max={totalWords}
              label="Known (Mastered)"
              sublabel={`${knownWords} words`}
              colorClass="bg-emerald-500"
            />
            <ProgressBar
              value={learningWords}
              max={totalWords}
              label="Learning / Needs Practice"
              sublabel={`${learningWords} words`}
              colorClass="bg-amber-500"
            />
            <ProgressBar
              value={totalWords - totalStudiedWords}
              max={totalWords}
              label="Unseen"
              sublabel={`${totalWords - totalStudiedWords} words`}
              colorClass="bg-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Category Progress */}
      <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
        <h2 className="text-sm font-semibold text-ink">Category Progress</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryProgress.map((cat) => (
            <div key={cat.id} className="rounded-xl border border-surface-border bg-canvas p-3.5">
              <ProgressBar
                value={cat.known}
                max={cat.total}
                label={cat.name}
                sublabel={`${cat.known}/${cat.total}`}
                heightClass="h-2"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
        <h2 className="text-sm font-semibold text-ink">Backup &amp; Restore</h2>
        <p className="mt-1 text-xs text-ink-muted">
          Export your learning history and favorites as JSON, or restore from a previous backup.
        </p>

        {feedback && (
          <div
            className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              feedback.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-slate-50"
          >
            <Upload className="h-4 w-4" />
            <span>Import JSON</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setFeedback({ type: 'success', text: 'All local progress has been reset.' });
                }}
                className="min-h-[44px] rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] rounded-xl border border-surface-border px-3 py-2 text-xs font-medium text-ink-muted"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
