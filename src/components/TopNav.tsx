import { Bell, Menu, Search } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useSidebar } from '../context/SidebarContext';
import { ThemeToggle } from './ThemeToggle';
import { useMediaQuery } from '../hooks/useMediaQuery';

export function TopNav() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const { toggle } = useSidebar();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <header className="sticky top-0 z-10 flex flex-col gap-4 rounded-[1.75rem] border border-slate-200/70 bg-white/85 px-4 py-4 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/75 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        {!isDesktop ? (
          <button className="rounded-3xl bg-slate-100/80 p-3 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700" onClick={toggle} type="button">
            <Menu className="h-5 w-5" />
          </button>
        ) : null}
        <div className="rounded-3xl bg-slate-100/80 p-3 text-slate-600 shadow-sm dark:bg-slate-800/70 dark:text-slate-300">
          <Search className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Quick search</p>
          <p className="text-sm text-slate-700 dark:text-slate-200">Search habit, goal, or note</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 justify-end">
        <button className="rounded-3xl bg-slate-100/80 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700" type="button">
          <Bell className="mr-2 inline h-4 w-4" />
          Alerts
        </button>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}
