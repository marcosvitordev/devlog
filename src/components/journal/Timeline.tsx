import type { JournalEntry } from '../../types'
import { formatDate, formatMinutes } from '../../utils/date'
import { typeLabel } from '../../pages/Journal'
import { Button } from '../ui/Button'

export function Timeline({ entries, onDelete }: { entries: JournalEntry[]; onDelete: (id: string) => void }) {
  const sorted = [...entries].sort((first, second) => `${second.date}${second.createdAt}`.localeCompare(`${first.date}${first.createdAt}`))
  return <ol className="relative space-y-5 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800">{sorted.map((entry) => <li key={entry.id} className="relative pl-9"><span className="absolute left-0 top-1.5 z-10 size-6 rounded-full border-4 border-slate-50 bg-indigo-500 dark:border-slate-950" /><article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="mb-2 flex flex-wrap items-center gap-2"><span className="rounded-lg bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{typeLabel[entry.type]}</span><time className="text-xs text-slate-400">{formatDate(entry.date)} · {formatMinutes(entry.duration)}</time></div><h2 className="text-lg font-bold text-slate-950 dark:text-white">{entry.title}</h2></div><Button size="sm" variant="ghost" className="text-rose-600" onClick={() => onDelete(entry.id)}>Excluir</Button></div><p className="mt-3 leading-7 text-slate-500">{entry.content}</p><div className="mt-4 flex flex-wrap gap-2">{entry.tags.map((tag) => <span key={tag} className="text-xs font-semibold text-slate-400">#{tag}</span>)}</div></article></li>)}</ol>
}
