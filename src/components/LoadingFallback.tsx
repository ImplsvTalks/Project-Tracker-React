export function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 px-8 py-6 shadow-glass backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
        <p className="text-base font-semibold">Loading premium interface…</p>
      </div>
    </div>
  );
}
