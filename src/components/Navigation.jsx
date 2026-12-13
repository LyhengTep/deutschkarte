import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Home,
  BookOpen,
  HelpCircle,
  Heart,
  BarChart3,
  GraduationCap,
  MessageSquareQuote,
  Menu,
  X,
} from 'lucide-react';

const PRIMARY_NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/quiz', label: 'Quiz', icon: HelpCircle },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/progress', label: 'Progress', icon: BarChart3 },
];

const PREP_NAV = [
  { to: '/exam', label: 'Exam Practice', icon: GraduationCap },
  { to: '/redemittel', label: 'Redemittel', icon: MessageSquareQuote },
];

function BrandLogo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
        <span className="text-base font-bold tracking-tight">DK</span>
      </div>
      <div className="min-w-0">
        <div className="text-base font-bold leading-tight text-ink">DeutschKarte</div>
        <div className="text-[11px] font-medium text-ink-muted">telc B1 Trainer</div>
      </div>
    </Link>
  );
}

function SidebarLinks({ onNavigate }) {
  const linkClass = ({ isActive }) =>
    `flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-light text-brand font-semibold'
        : 'text-ink-muted hover:bg-slate-100 hover:text-ink'
    }`;

  return (
    <nav className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto px-3 py-4" aria-label="Main navigation">
      <div className="space-y-6">
        <div>
          <p className="mb-2 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Study
          </p>
          <div className="space-y-1">
            {PRIMARY_NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={linkClass} onClick={onNavigate}>
                <Icon className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            telc B1 Prep
          </p>
          <div className="space-y-1">
            {PREP_NAV.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClass} onClick={onNavigate}>
                <Icon className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-surface-border bg-canvas p-3 text-xs text-ink-muted">
        <p className="font-semibold text-ink">Offline &amp; Private</p>
        <p className="mt-0.5 leading-relaxed">
          All vocabulary &amp; progress are stored locally on this device.
        </p>
      </div>
    </nav>
  );
}

export default function Navigation() {
  const [tabletDrawerOpen, setTabletDrawerOpen] = useState(false);

  return (
    <>
      {/* Desktop Fixed Sidebar (>= 1024px) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-surface-border bg-surface lg:flex">
        <div className="flex h-16 items-center border-b border-surface-border px-5">
          <BrandLogo />
        </div>
        <SidebarLinks />
      </aside>

      {/* Mobile & Tablet Top Header (< 1024px) */}
      <header className="pt-safe sticky top-0 z-30 flex h-14 items-center justify-between border-b border-surface-border bg-surface/95 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          {/* Tablet drawer button (md only) */}
          <button
            type="button"
            onClick={() => setTabletDrawerOpen(true)}
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted hover:bg-slate-100 hover:text-ink md:inline-flex"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <BrandLogo />
        </div>

        {/* Quick access to Exam Practice & Redemittel on mobile/tablet */}
        <div className="flex items-center gap-1.5">
          <NavLink
            to="/redemittel"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                isActive ? 'bg-brand-light text-brand' : 'text-ink-muted hover:bg-slate-100 hover:text-ink'
              }`
            }
          >
            <MessageSquareQuote className="h-4 w-4" />
            <span className="hidden xs:inline sm:inline">Redemittel</span>
          </NavLink>
          <NavLink
            to="/exam"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                isActive ? 'bg-brand-light text-brand' : 'bg-slate-100 text-ink hover:bg-slate-200/70'
              }`
            }
          >
            <GraduationCap className="h-4 w-4" />
            <span>Exam</span>
          </NavLink>
        </div>
      </header>

      {/* Tablet Slide-Over Drawer (768px - 1023px) */}
      {tabletDrawerOpen && (
        <div className="fixed inset-0 z-50 hidden md:block lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-ink/30 backdrop-blur-xs"
            onClick={() => setTabletDrawerOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 flex w-64 flex-col border-r border-surface-border bg-surface shadow-xl">
            <div className="flex h-14 items-center justify-between border-b border-surface-border px-4">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setTabletDrawerOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted hover:bg-slate-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarLinks onNavigate={() => setTabletDrawerOpen(false)} />
          </aside>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation (< 768px) */}
      <nav
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-surface-border bg-surface/95 backdrop-blur md:hidden"
        aria-label="Mobile bottom navigation"
      >
        <div className="grid grid-cols-5">
          {PRIMARY_NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-brand font-semibold' : 'text-ink-muted'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                      isActive ? 'bg-brand-light text-brand' : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
