export function ProgressBar({ value, label = 'Progresso' }: { value: number; label?: string }) {
  const safeValue = Math.max(0, Math.min(100, value))
  return (
    <div aria-label={`${label}: ${safeValue}%`}>
      <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-500"><span>{label}</span><span>{safeValue}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safeValue}><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all" style={{ width: `${safeValue}%` }} /></div>
    </div>
  )
}
