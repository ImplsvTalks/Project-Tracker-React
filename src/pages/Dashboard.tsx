import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="A modern home for your habits, goals, and weekly momentum."
      />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
        <div className="space-y-6">
          <Card title="Today’s Momentum">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-slate-50 p-5 text-slate-800 shadow-sm dark:bg-slate-950 dark:text-slate-100">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Streak</p>
                <p className="mt-3 text-4xl font-semibold">18</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-50 p-5 text-slate-800 shadow-sm dark:bg-slate-950 dark:text-slate-100">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Daily Score</p>
                <p className="mt-3 text-4xl font-semibold">92</p>
              </div>
            </div>
          </Card>

          <Card title="Upcoming Habits">
            <div className="space-y-4">
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Morning Meditation</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">7:00 AM • 10 min • Mindfulness</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Daily Review</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">8:30 PM • 15 min • Reflection</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Focus Snapshot">
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6 text-slate-800 shadow-sm dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-100">
              <p className="text-sm text-slate-500 dark:text-slate-400">You have maintained consistency for 5 consecutive days.</p>
              <div className="mt-6 h-44 rounded-[1.5rem] bg-gradient-to-br from-indigo-500 to-violet-500 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.24em] text-indigo-100/80">Premium insights</p>
                <p className="mt-4 text-3xl font-semibold">Keep momentum strong.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
