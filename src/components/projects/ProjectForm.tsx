import { useState, type FormEvent } from 'react'
import type { Project, ProjectStatus } from '../../types'
import { Button } from '../ui/Button'

export type ProjectInput = Pick<Project, 'name' | 'description' | 'status' | 'progress' | 'technologies'>

export function ProjectForm({ initial, onSubmit, onCancel }: { initial?: Project; onSubmit: (data: ProjectInput) => void; onCancel: () => void }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [status, setStatus] = useState<ProjectStatus>(initial?.status ?? 'planning')
  const [progress, setProgress] = useState(initial?.progress ?? 0)
  const [technologies, setTechnologies] = useState(initial?.technologies.join(', ') ?? '')

  function submit(event: FormEvent) {
    event.preventDefault()
    onSubmit({ name: name.trim(), description: description.trim(), status, progress, technologies: technologies.split(',').map((item) => item.trim()).filter(Boolean) })
  }

  const inputClass = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-indigo-900'
  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm font-semibold">Nome<input required maxLength={60} value={name} onChange={(event) => setName(event.target.value)} className={inputClass} placeholder="Meu projeto" /></label>
      <label className="block text-sm font-semibold">Descrição<textarea required maxLength={240} rows={3} value={description} onChange={(event) => setDescription(event.target.value)} className={inputClass} placeholder="O que você está construindo?" /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Status<select value={status} onChange={(event) => setStatus(event.target.value as ProjectStatus)} className={inputClass}><option value="planning">Planejamento</option><option value="active">Ativo</option><option value="paused">Pausado</option><option value="completed">Concluído</option></select></label><label className="block text-sm font-semibold">Progresso: {progress}%<input type="range" min="0" max="100" value={progress} onChange={(event) => setProgress(Number(event.target.value))} className="mt-4 w-full accent-indigo-600" /></label></div>
      <label className="block text-sm font-semibold">Tecnologias<input value={technologies} onChange={(event) => setTechnologies(event.target.value)} className={inputClass} placeholder="React, TypeScript, Node.js" /><span className="mt-1 block text-xs font-normal text-slate-400">Separe os itens por vírgulas.</span></label>
      <div className="flex justify-end gap-3 pt-2"><Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button><Button type="submit">Salvar projeto</Button></div>
    </form>
  )
}
