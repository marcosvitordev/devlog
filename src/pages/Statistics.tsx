import { Card, CardHeader } from '../components/ui/Card'
import { StatCard } from '../components/dashboard/StatCard'
import { useDevLog } from '../context/DevLogContext'
import { calculateStats } from '../utils/stats'
import { formatMinutes } from '../utils/date'
import type { ActivityType } from '../types'

const activityLabels: Record<ActivityType, string> = { code: 'Código', study: 'Estudo', meeting: 'Reuniões', review: 'Revisões', note: 'Notas' }

export function Statistics() {
  const { projects, entries, technologies } = useDevLog()
  const stats = calculateStats(projects, entries, technologies)
  const byType = Object.entries(activityLabels).map(([type, label]) => ({ type, label, minutes: entries.filter((entry) => entry.type === type).reduce((total, entry) => total + entry.duration, 0) }))
  const maxMinutes = Math.max(...byType.map((item) => item.minutes), 1)
  return <div className="space-y-6 animate-slide-in"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Tempo total" value={formatMinutes(stats.totalMinutes)} detail="registrado no diário" icon="◷" /><StatCard label="Dias ativos" value={stats.activeDays} detail="com registros" icon="▦" /><StatCard label="Progresso médio" value={`${stats.averageProgress}%`} detail="nos projetos" icon="↗" /><StatCard label="Stack" value={stats.technologyCount} detail="tecnologias" icon="⌘" /></div><Card><CardHeader title="Tempo por tipo de atividade" /><div className="space-y-4">{byType.map((item) => <div key={item.type} className="grid grid-cols-[5rem_1fr_auto] items-center gap-3 text-sm"><span className="font-semibold text-slate-500">{item.label}</span><div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${item.minutes / maxMinutes * 100}%` }} /></div><span className="w-16 text-right text-xs text-slate-400">{formatMinutes(item.minutes)}</span></div>)}</div></Card></div>
}
