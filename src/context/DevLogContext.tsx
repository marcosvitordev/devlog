import { createContext, useContext, type ReactNode } from 'react'
import { seedProjects } from '../data/seed'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Project } from '../types'
import type { ProjectInput } from '../components/projects/ProjectForm'
import { todayISO } from '../utils/date'

interface DevLogValue {
  projects: Project[]
  addProject: (data: ProjectInput) => void
  updateProject: (id: string, data: ProjectInput) => void
  deleteProject: (id: string) => void
}

const DevLogContext = createContext<DevLogValue | null>(null)

export function DevLogProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useLocalStorage<Project[]>('devlog-projects', seedProjects)
  const addProject = (data: ProjectInput) => {
    const date = todayISO()
    setProjects((current) => [{ ...data, id: crypto.randomUUID(), createdAt: date, updatedAt: date }, ...current])
  }
  const updateProject = (id: string, data: ProjectInput) => setProjects((current) => current.map((project) => project.id === id ? { ...project, ...data, updatedAt: todayISO() } : project))
  const deleteProject = (id: string) => setProjects((current) => current.filter((project) => project.id !== id))
  return <DevLogContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>{children}</DevLogContext.Provider>
}

export function useDevLog() {
  const context = useContext(DevLogContext)
  if (!context) throw new Error('useDevLog must be used inside DevLogProvider')
  return context
}
