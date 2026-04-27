import type { JournalEntry, Project, Technology } from '../types'

export const seedProjects: Project[] = [
  { id: 'project-devlog', name: 'DevLog', description: 'Diário pessoal para acompanhar a evolução como dev.', status: 'active', progress: 72, technologies: ['React', 'TypeScript', 'Tailwind CSS'], createdAt: '2026-04-01', updatedAt: '2026-06-25' },
  { id: 'project-api', name: 'API de Estudos', description: 'API REST para revisar arquitetura e testes.', status: 'planning', progress: 25, technologies: ['Node.js', 'PostgreSQL'], createdAt: '2026-05-07', updatedAt: '2026-06-20' },
  { id: 'project-portfolio', name: 'Portfólio', description: 'Nova versão do portfólio profissional.', status: 'completed', progress: 100, technologies: ['React', 'Vite'], createdAt: '2026-04-15', updatedAt: '2026-05-30' },
]

export const seedEntries: JournalEntry[] = [
  { id: 'entry-1', title: 'Dashboard responsivo', content: 'Estruturei os cards e ajustei o layout para telas menores.', date: '2026-06-25', duration: 95, type: 'code', projectId: 'project-devlog', tags: ['React', 'CSS'], createdAt: '2026-06-25T18:10:00.000Z' },
  { id: 'entry-2', title: 'Revisão de TypeScript', content: 'Estudei narrowing, generics e utility types.', date: '2026-06-24', duration: 60, type: 'study', tags: ['TypeScript'], createdAt: '2026-06-24T14:30:00.000Z' },
  { id: 'entry-3', title: 'Planejamento da API', content: 'Mapeei recursos, rotas e regras de negócio.', date: '2026-06-21', duration: 45, type: 'note', projectId: 'project-api', tags: ['Arquitetura'], createdAt: '2026-06-21T11:20:00.000Z' },
]

export const seedTechnologies: Technology[] = [
  { id: 'tech-react', name: 'React', category: 'frontend', proficiency: 78, notes: 'Hooks, composição e performance.', color: '#6366f1', createdAt: '2026-04-10' },
  { id: 'tech-typescript', name: 'TypeScript', category: 'frontend', proficiency: 72, notes: 'Tipos avançados e APIs seguras.', color: '#3b82f6', createdAt: '2026-04-12' },
  { id: 'tech-node', name: 'Node.js', category: 'backend', proficiency: 64, notes: 'APIs, streams e testes.', color: '#22c55e', createdAt: '2026-05-08' },
  { id: 'tech-postgres', name: 'PostgreSQL', category: 'database', proficiency: 55, notes: 'Modelagem e consultas.', color: '#0ea5e9', createdAt: '2026-05-11' },
]
