import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';
import { goalCards, milestoneGoals } from '../constants/goals';

export default function Goals() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <PageHeader
        title="Goals"
        subtitle="Build stronger progress paths and stay aligned with your long-term ambitions."
      />

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.75fr]">
        <Card title="Priority Goals">
          <div className="space-y-4">
            {goalCards.map((goal) => (
              <div key={goal.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{goal.title}</p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{goal.category}</p>
                  </div>
                  <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">{goal.due}</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" style={{ width: `${goal.progress}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Progress {goal.progress}%</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Milestone Overview">
          <div className="space-y-4 rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
            {milestoneGoals.map((milestone) => (
              <div key={milestone.label} className="flex items-center justify-between rounded-3xl border border-slate-200/80 bg-white px-4 py-4 dark:border-slate-700/80 dark:bg-slate-900">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{milestone.label}</p>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{milestone.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
