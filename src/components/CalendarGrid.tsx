const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dates = Array.from({ length: 28 }, (_, i) => i + 1);

export function CalendarGrid() {
  return (
    <div className="grid gap-3 rounded-[2rem] bg-slate-50 p-5 shadow-sm dark:bg-slate-950">
      <div className="grid grid-cols-7 gap-3 text-center text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
        {days.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-3">
        {Array.from({ length: 3 * 7 - dates.length }, (_, idx) => (
          <div key={`blank-${idx}`} className="h-24 rounded-3xl bg-transparent" />
        ))}
        {dates.map((date) => (
          <div
            key={date}
            className="group flex h-24 flex-col justify-between rounded-3xl border border-slate-200/75 bg-white p-3 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
          >
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{date}</span>
            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <div className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">Meditation</div>
              <div className="rounded-full bg-violet-100 px-2 py-1 text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">Reading</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
