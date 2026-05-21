import { useState, type FormEvent } from 'react'
import type { ActivityType, JournalEntry, Project } from '../../types'
import { todayISO } from '../../utils/date'
import { Button } from '../ui/Button'

export type EntryInput = Pick<JournalEntry, 'title' | 'content' | 'date' | 'duration' | 'type' | 'projectId' | 'tags'>

export function EntryForm({ projects, onSubmit, onCancel }: { projects: Project[]; onSubmit: (data: EntryInput) => void; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [date, setDate] = useState(todayISO())
  const [duration, setDuration] = useState(30)
  const [type, setType] = useState<ActivityType>('code')
  const [projectId, setProjectId] = useState('')
  const [tags, setTags] = useState('')
  const field = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800'
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit({ title: title.trim(), content: content.trim(), date, duration, type, projectId: projectId || undefined, tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean) }) }
  return <form onSubmit={submit} className="space-y-4"><label className="block text-sm font-semibold">Título<input required maxLength={80} className={field} value={title} onChange={(event) => setTitle(event.target.value)} /></label><label className="block text-sm font-semibold">Anotações<textarea required rows={4} maxLength={1000} className={field} value={content} onChange={(event) => setContent(event.target.value)} /></label><div className="grid gap-4 sm:grid-cols-3"><label className="block text-sm font-semibold">Data<input required type="date" className={field} value={date} onChange={(event) => setDate(event.target.value)} /></label><label className="block text-sm font-semibold">Duração (min)<input required type="number" min="1" max="1440" className={field} value={duration} onChange={(event) => setDuration(Number(event.target.value))} /></label><label className="block text-sm font-semibold">Tipo<select className={field} value={type} onChange={(event) => setType(event.target.value as ActivityType)}><option value="code">Código</option><option value="study">Estudo</option><option value="meeting">Reunião</option><option value="review">Revisão</option><option value="note">Nota</option></select></label></div><label className="block text-sm font-semibold">Projeto<select className={field} value={projectId} onChange={(event) => setProjectId(event.target.value)}><option value="">Sem projeto</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label><label className="block text-sm font-semibold">Tags<input className={field} value={tags} onChange={(event) => setTags(event.target.value)} placeholder="React, estudo, frontend" /></label><div className="flex justify-end gap-3"><Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button><Button type="submit">Registrar atividade</Button></div></form>
}
