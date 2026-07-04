interface ToggleSwitchProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

export function ToggleSwitch({ label, description, checked, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full flex-col gap-3 rounded-[1.75rem] border border-slate-200/80 bg-slate-100 p-5 text-left transition hover:border-indigo-500 hover:bg-white dark:border-slate-700/80 dark:bg-slate-950 dark:hover:border-indigo-400 dark:hover:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{label}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        <span
          className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
            checked ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
              checked ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </span>
      </div>
    </button>
  );
}
