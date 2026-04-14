export function StepPill({ label, active }: { label: string; active?: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
      }`}
    >
      {label}
    </span>
  );
}
