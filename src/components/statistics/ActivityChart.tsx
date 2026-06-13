import type { JournalEntry } from '../../types'
import { formatMinutes } from '../../utils/date'

export function ActivityChart({ entries }: { entries: JournalEntry[] }) {
  const days = [...new Set(entries.map((entry) => entry.date))].sort().slice(-7)
  const points = days.map((date) => ({ date, minutes: entries.filter((entry) => entry.date === date).reduce((total, entry) => total + entry.duration, 0) }))
  const max = Math.max(...points.map((point) => point.minutes), 1)
  if (!points.length) return <p className="py-8 text-center text-sm text-slate-400">Registre atividades para visualizar o gráfico.</p>
  return <div className="flex h-52 items-end gap-3" aria-label="Gráfico de minutos registrados por dia">{points.map((point) => <div key={point.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-semibold text-slate-400">{formatMinutes(point.minutes)}</span><div className="w-full max-w-14 rounded-t-xl bg-gradient-to-t from-indigo-600 to-violet-400 transition hover:opacity-80" style={{ height: `${Math.max(point.minutes / max * 100, 6)}%` }} title={`${point.date}: ${formatMinutes(point.minutes)}`} /><time className="text-[10px] text-slate-400">{point.date.slice(5).replace('-', '/')}</time></div>)}</div>
}
