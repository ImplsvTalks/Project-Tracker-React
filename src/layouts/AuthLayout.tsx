import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-3xl rounded-[2rem] bg-slate-900/85 p-8 shadow-glass backdrop-blur-xl ring-1 ring-white/10 sm:p-12">
        {children}
      </div>
    </div>
  );
}
