import type { JournalEntry, Project, Technology } from '../types'

export function calculateStats(projects: Project[], entries: JournalEntry[], technologies: Technology[]) {
  const totalMinutes = entries.reduce((total, entry) => total + entry.duration, 0)
  const activeProjects = projects.filter((project) => project.status === 'active').length
  const averageProgress = projects.length ? Math.round(projects.reduce((total, project) => total + project.progress, 0) / projects.length) : 0
  const activeDays = new Set(entries.map((entry) => entry.date)).size
  return { totalMinutes, activeProjects, averageProgress, activeDays, technologyCount: technologies.length }
}

