import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { EntryForm } from '../components/journal/EntryForm'
import { Timeline } from '../components/journal/Timeline'
import type { ActivityType } from '../types'
import { EmptyState } from '../components/ui/EmptyState'

const typeLabel = { code: 'Código', study: 'Estudo', meeting: 'Reunião', review: 'Revisão', note: 'Nota' }

export function Journal() {
  const { entries, projects, addEntry, deleteEntry } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  const [type, setType] = useState<ActivityType | 'all'>('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const visibleEntries = entries.filter((entry) => (type === 'all' || entry.type === type) && (!startDate || entry.date >= startDate) && (!endDate || entry.date <= endDate))
  return (
    <div className="space-y-4 animate-slide-in"><div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-end gap-3"><label className="text-xs font-bold text-slate-500">Tipo<select value={type} onChange={(event) => setType(event.target.value as ActivityType | 'all')} className="mt-1 block rounded-lg border border-slate-200 bg-transparent px-2 py-2 dark:border-slate-700"><option value="all">Todos</option>{Object.entries(typeLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-xs font-bold text-slate-500">De<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="mt-1 block rounded-lg border border-slate-200 bg-transparent px-2 py-2 dark:border-slate-700" /></label><label className="text-xs font-bold text-slate-500">Até<input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="mt-1 block rounded-lg border border-slate-200 bg-transparent px-2 py-2 dark:border-slate-700" /></label></div><Button onClick={() => setFormOpen(true)}>+ Nova atividade</Button></div>
      {visibleEntries.length ? <Timeline entries={visibleEntries} onDelete={deleteEntry} /> : <EmptyState title="Nenhuma atividade encontrada" description="Altere o período ou registre uma nova atividade." icon="✎" />}
      <Modal open={formOpen} title="Nova atividade" onClose={() => setFormOpen(false)}><EntryForm projects={projects} onCancel={() => setFormOpen(false)} onSubmit={(data) => { addEntry(data); setFormOpen(false) }} /></Modal>
    </div>
  )
}

export { typeLabel }
