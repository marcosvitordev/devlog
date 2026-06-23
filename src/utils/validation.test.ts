import { describe, expect, it } from 'vitest'
import { validateProject, validateTechnology } from './validation'

describe('form validation', () => {
  it('rejects short project descriptions', () => {
    expect(validateProject({ name: 'DevLog', description: 'curta', status: 'active', progress: 50, technologies: [] })).toContain('10 caracteres')
  })

  it('accepts valid technology data', () => {
    expect(validateTechnology({ name: 'React', category: 'frontend', proficiency: 80, notes: '', color: '#000000' })).toBeNull()
  })
})
