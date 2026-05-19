import { Card } from '../components/ui/Card'
import { seedEntries } from '../data/seed'
import { formatDate, formatMinutes } from '../utils/date'

const typeLabel = { code: 'Código', study: 'Estudo', meeting: 'Reunião', review: 'Revisão', note: 'Nota' }

export function Journal() {
  return (
    <div className="space-y-4 animate-slide-in">
      {seedEntries.map((entry) => <Card key={entry.id}><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="mb-2 flex flex-wrap items-center gap-2"><span className="rounded-lg bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{typeLabel[entry.type]}</span><span className="text-xs text-slate-400">{formatDate(entry.date)} · {formatMinutes(entry.duration)}</span></div><h2 className="text-lg font-bold text-slate-950 dark:text-white">{entry.title}</h2></div></div><p className="mt-3 leading-7 text-slate-500">{entry.content}</p><div className="mt-4 flex flex-wrap gap-2">{entry.tags.map((tag) => <span key={tag} className="text-xs font-semibold text-slate-400">#{tag}</span>)}</div></Card>)}
    </div>
  )
}

export { typeLabel }
