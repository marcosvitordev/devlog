import { createContext, useContext, type ReactNode } from 'react'
import { seedEntries, seedProjects, seedTechnologies } from '../data/seed'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { JournalEntry, Project, Technology } from '../types'
import type { ProjectInput } from '../components/projects/ProjectForm'
import { todayISO } from '../utils/date'
import type { EntryInput } from '../components/journal/EntryForm'
import type { TechnologyInput } from '../components/technologies/TechnologyForm'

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
}

const DevLogContext = createContext<DevLogValue | null>(null)

export function DevLogProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useLocalStorage<Project[]>('devlog-projects', seedProjects)
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>('devlog-entries', seedEntries)
  const [technologies, setTechnologies] = useLocalStorage<Technology[]>('devlog-technologies', seedTechnologies)
  const addProject = (data: ProjectInput) => {
    const date = todayISO()
    setProjects((current) => [{ ...data, id: crypto.randomUUID(), createdAt: date, updatedAt: date }, ...current])
  }
  const updateProject = (id: string, data: ProjectInput) => setProjects((current) => current.map((project) => project.id === id ? { ...project, ...data, updatedAt: todayISO() } : project))
  const deleteProject = (id: string) => setProjects((current) => current.filter((project) => project.id !== id))
  const addEntry = (data: EntryInput) => setEntries((current) => [{ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...current])
  const deleteEntry = (id: string) => setEntries((current) => current.filter((entry) => entry.id !== id))
  const addTechnology = (data: TechnologyInput) => setTechnologies((current) => [{ ...data, id: crypto.randomUUID(), createdAt: todayISO() }, ...current])
  const deleteTechnology = (id: string) => setTechnologies((current) => current.filter((technology) => technology.id !== id))
  return <DevLogContext.Provider value={{ projects, addProject, updateProject, deleteProject, entries, addEntry, deleteEntry, technologies, addTechnology, deleteTechnology }}>{children}</DevLogContext.Provider>
}

export function useDevLog() {
  const context = useContext(DevLogContext)
  if (!context) throw new Error('useDevLog must be used inside DevLogProvider')
  return context
}
