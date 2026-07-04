import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';
import { motion } from 'framer-motion';

const habits = [
  { title: 'Morning Meditation', description: 'Deep breathing and focus routine', streak: 14, category: 'Wellness' },
  { title: 'Daily Reading', description: 'Read for growth and reflection', streak: 9, category: 'Learning' },
  { title: 'Evening Journaling', description: 'Capture highlights and reflections', streak: 6, category: 'Reflection' },
  { title: 'Hydration Check', description: 'Stay hydrated every 2 hours', streak: 12, category: 'Health' }
];

export default function Habits() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader
        title="Habits"
        subtitle="Create, review, and optimize the habits that shape your daily routine."
      />

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <Card title="Habit Library">
            <div className="grid gap-4 sm:grid-cols-2">
              {habits.map((habit) => (
                <article key={habit.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{habit.category}</p>
                    <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">Streak {habit.streak}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{habit.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{habit.description}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <button className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700" type="button">
                      View
                    </button>
                    <button className="rounded-3xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800" type="button">
                      Edit
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </Card>
        </div>

        <Card title="Focus Filters">
          <div className="space-y-4">
            <div className="rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Today</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Showing your daily priority habits and energy checkpoints.</p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Category</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Wellness', 'Learning', 'Reflection', 'Health'].map((category) => (
                  <button key={category} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" type="button">
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
