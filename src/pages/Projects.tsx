import { Card } from '../components/ui/Card'
import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { ProjectForm } from '../components/projects/ProjectForm'

const statusLabel = { planning: 'Planejamento', active: 'Ativo', paused: 'Pausado', completed: 'Concluído' }

export function Projects() {
  const { projects, addProject } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  return (
    <div className="animate-slide-in"><div className="mb-5 flex justify-end"><Button onClick={() => setFormOpen(true)}>+ Novo projeto</Button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id} className="flex flex-col">
          <div className="mb-4 flex items-start justify-between gap-3"><div className="grid size-11 place-items-center rounded-xl bg-indigo-50 font-black text-indigo-600 dark:bg-indigo-500/10">{project.name.slice(0, 2).toUpperCase()}</div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800">{statusLabel[project.status]}</span></div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">{project.name}</h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{technology}</span>)}</div>
        </Card>
      ))}</div><Modal open={formOpen} title="Novo projeto" onClose={() => setFormOpen(false)}><ProjectForm onCancel={() => setFormOpen(false)} onSubmit={(data) => { addProject(data); setFormOpen(false) }} /></Modal>
    </div>
  )
}
