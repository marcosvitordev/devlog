import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { TechnologyForm } from '../components/technologies/TechnologyForm'
import { Badge } from '../components/ui/Badge'

const categoryLabel = { frontend: 'Frontend', backend: 'Backend', database: 'Banco de dados', devops: 'DevOps', tool: 'Ferramenta', other: 'Outro' }

export function Technologies() {
  const { technologies, addTechnology, deleteTechnology } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'name' | 'proficiency'>('proficiency')
  const visibleTechnologies = [...technologies].filter((technology) => `${technology.name} ${technology.notes} ${technology.category}`.toLowerCase().includes(query.toLowerCase())).sort((first, second) => sort === 'name' ? first.name.localeCompare(second.name) : second.proficiency - first.proficiency)
  return <div className="animate-slide-in"><div className="mb-5 flex flex-wrap justify-end gap-2"><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar tecnologia" aria-label="Buscar tecnologias" className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" /><select value={sort} onChange={(event) => setSort(event.target.value as 'name' | 'proficiency')} aria-label="Ordenar tecnologias" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"><option value="proficiency">Maior proficiência</option><option value="name">Nome</option></select><Button onClick={() => setFormOpen(true)}>+ Nova tecnologia</Button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{visibleTechnologies.map((technology) => <Card key={technology.id}><div className="mb-5 flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl font-black text-white" style={{ backgroundColor: technology.color }}>{technology.name.slice(0, 2).toUpperCase()}</span><div><h2 className="font-bold text-slate-950 dark:text-white">{technology.name}</h2><Badge tone={technology.category === 'backend' ? 'emerald' : technology.category === 'database' ? 'amber' : 'indigo'}>{categoryLabel[technology.category]}</Badge></div></div><Button size="sm" variant="ghost" className="text-rose-600" onClick={() => deleteTechnology(technology.id)}>×</Button></div><ProgressBar value={technology.proficiency} label="Proficiência" /><p className="mt-4 text-sm leading-6 text-slate-500">{technology.notes}</p></Card>)}</div><Modal open={formOpen} title="Nova tecnologia" onClose={() => setFormOpen(false)}><TechnologyForm onCancel={() => setFormOpen(false)} onSubmit={(data) => { addTechnology(data); setFormOpen(false) }} /></Modal></div>
}

export { categoryLabel }
