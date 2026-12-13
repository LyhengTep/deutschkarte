export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  sublabel,
  colorClass = 'bg-brand',
  heightClass = 'h-2.5',
}) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;

  return (
    <div className="w-full">
      {(label || sublabel) && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-medium">
          {label && <span className="text-ink">{label}</span>}
          {sublabel && <span className="text-ink-muted">{sublabel}</span>}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200/80 ${heightClass}`}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`${heightClass} rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
