import type { JournalEntry } from '../../types'
import { formatMinutes } from '../../utils/date'

export function ActivityHeatmap({ entries }: { entries: JournalEntry[] }) {
  const latest = entries.length ? [...entries].sort((a, b) => b.date.localeCompare(a.date))[0].date : new Date().toISOString().slice(0, 10)
  const end = new Date(`${latest}T12:00:00`)
  const days = Array.from({ length: 28 }, (_, index) => {
    const date = new Date(end)
    date.setDate(end.getDate() - (27 - index))
    const value = date.toISOString().slice(0, 10)
    const minutes = entries.filter((entry) => entry.date === value).reduce((total, entry) => total + entry.duration, 0)
    return { date: value, minutes }
  })
  const tone = (minutes: number) => minutes === 0 ? 'bg-slate-100 dark:bg-slate-800' : minutes < 45 ? 'bg-indigo-200 dark:bg-indigo-900' : minutes < 90 ? 'bg-indigo-400 dark:bg-indigo-700' : 'bg-indigo-600'
  return <div><div className="grid grid-cols-7 gap-2" aria-label="Mapa de atividade dos últimos 28 dias">{days.map((day) => <div key={day.date} className={`aspect-square rounded-md ${tone(day.minutes)}`} title={`${day.date}: ${formatMinutes(day.minutes)}`} aria-label={`${day.date}, ${formatMinutes(day.minutes)}`} />)}</div><div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-slate-400"><span>Menos</span>{[0, 30, 60, 100].map((minutes) => <span key={minutes} className={`size-3 rounded-sm ${tone(minutes)}`} />)}<span>Mais</span></div></div>
}
