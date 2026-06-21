import { StatCard } from '../components/dashboard/StatCard'
import { ActivityChart } from '../components/statistics/ActivityChart'
import { ActivityHeatmap } from '../components/statistics/ActivityHeatmap'
import { DataManager } from '../components/settings/DataManager'
import { Card, CardHeader } from '../components/ui/Card'
import { useDevLog } from '../context/DevLogContext'
import type { ActivityType } from '../types'
import { formatMinutes } from '../utils/date'
import { calculateStats } from '../utils/stats'

const activityLabels: Record<ActivityType, string> = { code: 'Código', study: 'Estudo', meeting: 'Reuniões', review: 'Revisões', note: 'Notas' }

export function Statistics() {
  const { projects, entries, technologies } = useDevLog()
  const stats = calculateStats(projects, entries, technologies)
  const byType = Object.entries(activityLabels).map(([type, label]) => ({ type, label, minutes: entries.filter((entry) => entry.type === type).reduce((total, entry) => total + entry.duration, 0) }))
  const maxMinutes = Math.max(...byType.map((item) => item.minutes), 1)
  return (
    <div className="space-y-6 animate-slide-in">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tempo total" value={formatMinutes(stats.totalMinutes)} detail="registrado no diário" icon="◷" />
        <StatCard label="Dias ativos" value={stats.activeDays} detail="com registros" icon="▦" />
        <StatCard label="Progresso médio" value={`${stats.averageProgress}%`} detail="nos projetos" icon="↗" />
        <StatCard label="Stack" value={stats.technologyCount} detail="tecnologias" icon="⌘" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card><CardHeader title="Atividade recente" /><ActivityChart entries={entries} /></Card>
        <Card><CardHeader title="Tempo por tipo" /><div className="space-y-4">{byType.map((item) => <div key={item.type} className="grid grid-cols-[5rem_1fr_auto] items-center gap-3 text-sm"><span className="font-semibold text-slate-500">{item.label}</span><div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${item.minutes / maxMinutes * 100}%` }} /></div><span className="w-16 text-right text-xs text-slate-400">{formatMinutes(item.minutes)}</span></div>)}</div></Card>
      </div>
      <Card><CardHeader title="Consistência — últimos 28 dias" /><ActivityHeatmap entries={entries} /></Card>
      <Card><CardHeader title="Backup dos dados" /><DataManager /></Card>
    </div>
  )
}
