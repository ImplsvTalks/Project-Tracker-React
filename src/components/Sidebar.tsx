import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { useSidebar } from '../context/SidebarContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { navItems } from '../constants/navigation';
import { cn } from '../utils/cn';

export function Sidebar() {
  const { isOpen, close } = useSidebar();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <>
      {!isDesktop && isOpen ? (
        <div className="fixed inset-0 z-20 bg-slate-950/40 backdrop-blur-sm" onClick={close} />
      ) : null}

      <aside
        className={cn(
          'fixed top-0 z-30 h-full w-[18rem] border-r border-slate-200/70 bg-white/90 px-5 py-6 shadow-glass backdrop-blur-xl transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-950/95 lg:w-[18rem] xl:w-[20rem]',
          isDesktop ? 'left-0' : isOpen ? 'left-0' : '-left-full'
        )}
      >
        <div className="mb-10 flex items-center justify-between gap-3">
          <div className="rounded-3xl bg-indigo-500/10 p-4 text-indigo-600 shadow-sm dark:bg-indigo-400/10 dark:text-indigo-300">
            <p className="text-sm uppercase tracking-[0.24em] text-indigo-500 dark:text-indigo-300">Habitory</p>
            <h1 className="mt-2 text-2xl font-semibold">Premium Tracker</h1>
          </div>
          {!isDesktop ? (
            <button className="rounded-3xl bg-slate-100 p-3 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" onClick={close} type="button">
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition duration-200',
                    isActive
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  )
                }
                onClick={() => {
                  if (!isDesktop) close();
                }}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
