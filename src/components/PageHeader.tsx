import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-[2rem] bg-slate-100/80 p-6 shadow-sm dark:bg-slate-900/70', className)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Overview</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-50">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </div>
  );
}
