import { Menu, Search } from 'lucide-react';
import type { ReactNode } from 'react';

interface TopBarProps {
  breadcrumbs: string[];
  onOpenMobileNav: () => void;
  onOpenSearch: () => void;
  primaryAction?: ReactNode;
}

export function TopBar({
  breadcrumbs,
  onOpenMobileNav,
  onOpenSearch,
  primaryAction,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 lg:px-8 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0 focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm min-w-0 flex-1 overflow-hidden"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            if (!isLast) {
              return (
                <span
                  key={`${crumb}-${index}`}
                  className="hidden sm:inline-flex items-center gap-2 shrink-0"
                >
                  {index > 0 && (
                    <span className="text-slate-300 shrink-0" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span className="text-slate-500 whitespace-nowrap">{crumb}</span>
                </span>
              );
            }
            return (
              <span
                key={`${crumb}-${index}`}
                className="flex items-center gap-2 min-w-0"
              >
                {index > 0 && (
                  <span
                    className="hidden sm:inline text-slate-300 shrink-0"
                    aria-hidden="true"
                  >
                    /
                  </span>
                )}
                <span className="font-semibold text-slate-900 truncate">
                  {crumb}
                </span>
              </span>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search"
          className="inline-flex h-10 w-10 sm:h-9 sm:w-auto items-center justify-center gap-2 rounded-md border border-slate-200 bg-slate-50 sm:px-3 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Search</span>
        </button>

        {primaryAction}
      </div>
    </header>
  );
}
