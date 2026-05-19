import { Card } from '../components/ui/Card'
import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { ProjectForm } from '../components/projects/ProjectForm'
import type { Project, ProjectStatus } from '../types'
import { ProgressBar } from '../components/ui/ProgressBar'

const statusLabel = { planning: 'Planejamento', active: 'Ativo', paused: 'Pausado', completed: 'Concluído' }

export function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Project | undefined>()
  const [deleting, setDeleting] = useState<Project | undefined>()
  const [status, setStatus] = useState<ProjectStatus | 'all'>('all')
  const [query, setQuery] = useState('')
  const visibleProjects = [...projects]
    .filter((project) => (status === 'all' || project.status === status) && `${project.name} ${project.description} ${project.technologies.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
    .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt))
  return (
    <div className="animate-slide-in"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap gap-2">{(['all', 'planning', 'active', 'paused', 'completed'] as const).map((item) => <button key={item} onClick={() => setStatus(item)} className={`rounded-lg px-3 py-2 text-xs font-bold transition ${status === item ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 dark:bg-slate-900'}`}>{item === 'all' ? 'Todos' : statusLabel[item]}</button>)}</div><div className="flex gap-2"><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="Buscar projetos" aria-label="Buscar projetos" /><Button onClick={() => setFormOpen(true)}>+ Novo projeto</Button></div></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {visibleProjects.map((project) => (
        <Card key={project.id} className="flex flex-col">
          <div className="mb-4 flex items-start justify-between gap-3"><div className="grid size-11 place-items-center rounded-xl bg-indigo-50 font-black text-indigo-600 dark:bg-indigo-500/10">{project.name.slice(0, 2).toUpperCase()}</div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800">{statusLabel[project.status]}</span></div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">{project.name}</h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{project.description}</p>
          <div className="mt-4"><ProgressBar value={project.progress} /></div>
          <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{technology}</span>)}</div><div className="mt-4 flex gap-2"><Button size="sm" variant="ghost" onClick={() => { setEditing(project); setFormOpen(true) }}>Editar</Button><Button size="sm" variant="ghost" className="text-rose-600" onClick={() => setDeleting(project)}>Excluir</Button></div>
        </Card>
      ))}</div><Modal open={formOpen} title={editing ? 'Editar projeto' : 'Novo projeto'} onClose={() => { setFormOpen(false); setEditing(undefined) }}><ProjectForm initial={editing} onCancel={() => { setFormOpen(false); setEditing(undefined) }} onSubmit={(data) => { if (editing) updateProject(editing.id, data); else addProject(data); setFormOpen(false); setEditing(undefined) }} /></Modal><Modal open={Boolean(deleting)} title="Excluir projeto" onClose={() => setDeleting(undefined)}><p className="mb-6 text-slate-500">Tem certeza de que deseja excluir <strong>{deleting?.name}</strong>? Esta ação não pode ser desfeita.</p><div className="flex justify-end gap-3"><Button variant="ghost" onClick={() => setDeleting(undefined)}>Cancelar</Button><Button variant="danger" onClick={() => { if (deleting) deleteProject(deleting.id); setDeleting(undefined) }}>Excluir</Button></div></Modal>
    </div>
  )
}
