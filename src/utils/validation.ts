import type { EntryInput } from '../components/journal/EntryForm'
import type { ProjectInput } from '../components/projects/ProjectForm'
import type { TechnologyInput } from '../components/technologies/TechnologyForm'

export function validateProject(data: ProjectInput) {
  if (data.name.trim().length < 2) return 'Informe um nome com pelo menos 2 caracteres.'
  if (data.description.trim().length < 10) return 'Descreva o projeto com pelo menos 10 caracteres.'
  if (data.progress < 0 || data.progress > 100) return 'O progresso deve ficar entre 0 e 100.'
  return null
}

export function validateEntry(data: EntryInput) {
  if (data.title.trim().length < 3) return 'Informe um título com pelo menos 3 caracteres.'
  if (data.content.trim().length < 10) return 'A anotação precisa ter pelo menos 10 caracteres.'
  if (data.duration < 1 || data.duration > 1440) return 'A duração deve ficar entre 1 e 1440 minutos.'
  return null
}

export function validateTechnology(data: TechnologyInput) {
  if (data.name.trim().length < 2) return 'Informe o nome da tecnologia.'
  if (data.proficiency < 0 || data.proficiency > 100) return 'A proficiência deve ficar entre 0 e 100.'
  return null
}
