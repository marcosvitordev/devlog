import { describe, expect, it } from 'vitest'
import type { JournalEntry, Project, Technology } from '../types'
import { calculateStats } from './stats'

describe('calculateStats', () => {
  it('summarizes projects, time, days and technologies', () => {
    const projects = [
      { id: '1', name: 'A', description: '', status: 'active', progress: 50, technologies: [], createdAt: '2026-01-01', updatedAt: '2026-01-01' },
      { id: '2', name: 'B', description: '', status: 'completed', progress: 100, technologies: [], createdAt: '2026-01-01', updatedAt: '2026-01-01' },
    ] as Project[]
    const entries = [
      { id: '1', title: 'A', content: '', date: '2026-01-01', duration: 30, type: 'code', tags: [], createdAt: '' },
      { id: '2', title: 'B', content: '', date: '2026-01-02', duration: 90, type: 'study', tags: [], createdAt: '' },
    ] as JournalEntry[]
    const technologies = [{ id: '1' }] as Technology[]
    expect(calculateStats(projects, entries, technologies)).toEqual({ totalMinutes: 120, activeProjects: 1, averageProgress: 75, activeDays: 2, technologyCount: 1 })
  })

  it('handles an empty journal', () => {
    expect(calculateStats([], [], [])).toEqual({ totalMinutes: 0, activeProjects: 0, averageProgress: 0, activeDays: 0, technologyCount: 0 })
  })
})
