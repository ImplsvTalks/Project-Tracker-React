import { motion } from 'framer-motion';
import { useThemeStore } from '../store/themeStore';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export default function Settings() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Configure your experience, appearance, and premium habit preferences."
      />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.75fr]">
        <Card title="Preferences">
          <div className="space-y-4">
            <ToggleSwitch
              label="Dark Mode"
              description="Switch between light and dark themes for a premium experience."
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
            <ToggleSwitch
              label="Daily Reminder"
              description="Enable a subtle reminder to keep your consistency on track."
              checked={false}
              onChange={() => undefined}
            />
          </div>
        </Card>

        <Card title="Account Settings">
          <div className="space-y-4 rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-950">
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Connected account</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">You’re signed in with your premium account.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Manage email and in-app habit notifications.</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
}
