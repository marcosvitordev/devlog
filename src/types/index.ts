export type ProjectStatus = 'planning' | 'active' | 'paused' | 'completed'
export type ActivityType = 'code' | 'study' | 'meeting' | 'review' | 'note'
export type TechnologyCategory = 'frontend' | 'backend' | 'database' | 'devops' | 'tool' | 'other'
export type Page = 'dashboard' | 'projects' | 'journal' | 'technologies' | 'statistics'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  progress: number
  technologies: string[]
  createdAt: string
  updatedAt: string
}

export interface JournalEntry {
  id: string
  title: string
  content: string
  date: string
  duration: number
  type: ActivityType
  projectId?: string
  tags: string[]
  createdAt: string
}

export interface Technology {
  id: string
  name: string
  category: TechnologyCategory
  proficiency: number
  notes: string
  color: string
  createdAt: string
}

export interface DateRange {
  start: string
  end: string
}

export interface ToastMessage {
  id: string
  message: string
  tone: 'success' | 'error' | 'info'
}

export interface DevLogBackup {
  version: 1
  exportedAt: string
  projects: Project[]
  entries: JournalEntry[]
  technologies: Technology[]
}
