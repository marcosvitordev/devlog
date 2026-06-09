import { StatCard } from '../components/dashboard/StatCard'
import { Card, CardHeader } from '../components/ui/Card'
import { seedEntries, seedProjects } from '../data/seed'
import { useDevLog } from '../context/DevLogContext'
import { formatDate, formatMinutes } from '../utils/date'
import { calculateStats } from '../utils/stats'

export function Dashboard() {
  const { projects, entries, technologies } = useDevLog()
  const stats = calculateStats(projects, entries, technologies)
  return (
    <div className="space-y-6 animate-slide-in">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Projetos ativos" value={stats.activeProjects} detail={`${projects.length} projetos no total`} icon="◇" />
        <StatCard label="Tempo registrado" value={formatMinutes(stats.totalMinutes)} detail={`${stats.activeDays} dias com atividade`} icon="◷" />
        <StatCard label="Progresso médio" value={`${stats.averageProgress}%`} detail="em todos os projetos" icon="↗" />
        <StatCard label="Tecnologias" value={stats.technologyCount} detail="na sua stack" icon="⌘" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <Card><CardHeader title="Atividades recentes" />
          <div className="space-y-4">{seedEntries.map((entry) => <article key={entry.id} className="border-l-2 border-indigo-200 pl-4 dark:border-indigo-800"><div className="flex justify-between gap-3"><h3 className="font-bold text-slate-800 dark:text-slate-100">{entry.title}</h3><span className="whitespace-nowrap text-xs text-slate-400">{formatDate(entry.date)}</span></div><p className="mt-1 line-clamp-2 text-sm text-slate-500">{entry.content}</p></article>)}</div>
        </Card>
        <Card><CardHeader title="Projetos em destaque" />
          <div className="space-y-4">{seedProjects.slice(0, 3).map((project) => <article key={project.id}><div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold">{project.name}</span><span className="text-slate-400">{project.progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${project.progress}%` }} /></div></article>)}</div>
        </Card>
      </div>
    </div>
  )
}
