import { createContext, useContext, useState, type ReactNode } from 'react'
import { seedEntries, seedProjects, seedTechnologies } from '../data/seed'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { DevLogBackup, JournalEntry, Project, Technology, ToastMessage } from '../types'
import type { ProjectInput } from '../components/projects/ProjectForm'
import { todayISO } from '../utils/date'
import type { EntryInput } from '../components/journal/EntryForm'
import type { TechnologyInput } from '../components/technologies/TechnologyForm'
import { ToastViewport } from '../components/ui/Toast'
import { validateProject } from '../utils/validation'

interface DevLogValue {
  projects: Project[]
  addProject: (data: ProjectInput) => void
  updateProject: (id: string, data: ProjectInput) => void
  deleteProject: (id: string) => void
  entries: JournalEntry[]
  addEntry: (data: EntryInput) => void
  deleteEntry: (id: string) => void
  technologies: Technology[]
  addTechnology: (data: TechnologyInput) => void
  deleteTechnology: (id: string) => void
  restoreBackup: (backup: DevLogBackup) => void
}

const DevLogContext = createContext<DevLogValue | null>(null)

export function DevLogProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [projects, setProjects] = useLocalStorage<Project[]>('devlog-projects', seedProjects)
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>('devlog-entries', seedEntries)
  const [technologies, setTechnologies] = useLocalStorage<Technology[]>('devlog-technologies', seedTechnologies)
  const notify = (message: string, tone: ToastMessage['tone'] = 'success') => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3200)
  }
  const addProject = (data: ProjectInput) => {
    const error = validateProject(data)
    if (error) { notify(error, 'error'); return }
    const date = todayISO()
    setProjects((current) => [{ ...data, id: crypto.randomUUID(), createdAt: date, updatedAt: date }, ...current])
    notify('Projeto criado com sucesso.')
  }
  const updateProject = (id: string, data: ProjectInput) => setProjects((current) => current.map((project) => project.id === id ? { ...project, ...data, updatedAt: todayISO() } : project))
  const deleteProject = (id: string) => { setProjects((current) => current.filter((project) => project.id !== id)); notify('Projeto excluído.', 'info') }
  const addEntry = (data: EntryInput) => { setEntries((current) => [{ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...current]); notify('Atividade registrada.') }
  const deleteEntry = (id: string) => setEntries((current) => current.filter((entry) => entry.id !== id))
  const addTechnology = (data: TechnologyInput) => { setTechnologies((current) => [{ ...data, id: crypto.randomUUID(), createdAt: todayISO() }, ...current]); notify('Tecnologia adicionada.') }
  const deleteTechnology = (id: string) => setTechnologies((current) => current.filter((technology) => technology.id !== id))
  const restoreBackup = (backup: DevLogBackup) => {
    setProjects(backup.projects)
    setEntries(backup.entries)
    setTechnologies(backup.technologies)
    notify('Backup importado com sucesso.')
  }
  return <DevLogContext.Provider value={{ projects, addProject, updateProject, deleteProject, entries, addEntry, deleteEntry, technologies, addTechnology, deleteTechnology, restoreBackup }}>{children}<ToastViewport messages={toasts} onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))} /></DevLogContext.Provider>
}

export function useDevLog() {
  const context = useContext(DevLogContext)
  if (!context) throw new Error('useDevLog must be used inside DevLogProvider')
  return context
}
