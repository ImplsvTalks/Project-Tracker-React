import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

const journalEntries = [
  { date: 'Today', title: 'Reflection on momentum', snippet: 'Focused habits felt lighter today, especially during the mid-afternoon routine.' },
  { date: 'Yesterday', title: 'Evening reset', snippet: 'Completed the breathing ritual and closed out with a five-minute gratitude note.' },
  { date: 'Jun 28', title: 'Morning clarity', snippet: 'A stronger start after prioritizing hydration and a short walk.' }
];

export default function Journal() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <PageHeader
        title="Journal"
        subtitle="Capture daily reflections, habit wins, and mindful progress in a serene space."
      />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.75fr]">
        <Card title="Recent Entries">
          <div className="space-y-4">
            {journalEntries.map((entry) => (
              <article key={entry.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{entry.date}</p>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">Completed</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{entry.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{entry.snippet}</p>
              </article>
            ))}
          </div>
        </Card>

        <Card title="Journal Tips">
          <div className="space-y-4 rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Focus prompt</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Write one habit win and one lesson from today to deepen your progress.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Habit highlight</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Capture the smallest action that made today feel more intentional.</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
