import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

const achievements = [
  { title: '21-Day Habit Master', description: 'Reached a full 3-week streak for core habits.', reward: 'Premium theme unlocked' },
  { title: 'Consistency Champion', description: 'Completed every planned habit for 5 days in a row.', reward: 'Focus boost guide' },
  { title: 'Morning Momentum', description: 'Completed 8 morning habits this week.', reward: 'Habit streak badge' }
];

export default function Achievements() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <PageHeader
        title="Achievements"
        subtitle="Celebrate your progress with premium badges and milestone rewards."
      />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.75fr]">
        <Card title="Recent Achievements">
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{achievement.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{achievement.description}</p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-200">{achievement.reward}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Badge Collection">
          <div className="grid gap-4 rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Streak badges earned</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-100">4</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Premium milestones</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-100">2</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
