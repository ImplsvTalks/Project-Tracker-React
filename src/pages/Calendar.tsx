import { motion } from 'framer-motion';
import { CalendarGrid } from '../components/CalendarGrid';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';

export default function Calendar() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <PageHeader
        title="Calendar"
        subtitle="A premium habit calendar that helps you visualize progress and stay consistent."
      />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card title="Monthly Habit View">
          <CalendarGrid />
        </Card>

        <Card title="Today’s Focus">
          <div className="space-y-4 rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Next habit</p>
              <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-slate-100">Mindful Movement</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">7:30 PM • 20 min • Wellness</p>
            </div>
            <div className="grid gap-3">
              <div className="rounded-[1.5rem] bg-white p-4 shadow-sm dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">Streak</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">18 days</p>
              </div>
              <div className="rounded-[1.5rem] bg-white p-4 shadow-sm dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">Completion rate</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">92%</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
