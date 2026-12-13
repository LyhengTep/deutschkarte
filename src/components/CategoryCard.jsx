import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/learn?category=${category.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-surface-border bg-surface p-4 shadow-card transition-all hover:border-brand-border hover:shadow-card-hover"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-ink group-hover:text-brand">
              {category.name}
            </h3>
            <p className="text-xs text-ink-muted">{category.english}</p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
        </div>
      </div>

      <div className="mt-4">
        <ProgressBar
          value={category.known}
          max={category.total}
          sublabel={`${category.known}/${category.total} known`}
          heightClass="h-1.5"
        />
      </div>
    </Link>
  );
}
