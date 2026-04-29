import { Card } from '../ui/Card'

export function StatCard({ label, value, detail, icon }: { label: string; value: string | number; detail: string; icon: string }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute -right-3 -top-3 grid size-16 place-items-center rounded-full bg-indigo-50 text-2xl dark:bg-indigo-500/10">{icon}</div>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <strong className="mt-2 block text-3xl text-slate-950 dark:text-white">{value}</strong>
      <span className="mt-1 block text-xs text-slate-400">{detail}</span>
    </Card>
  )
}
