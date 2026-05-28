import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { TechnologyForm } from '../components/technologies/TechnologyForm'

const categoryLabel = { frontend: 'Frontend', backend: 'Backend', database: 'Banco de dados', devops: 'DevOps', tool: 'Ferramenta', other: 'Outro' }

export function Technologies() {
  const { technologies, addTechnology, deleteTechnology } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  return <div className="animate-slide-in"><div className="mb-5 flex justify-end"><Button onClick={() => setFormOpen(true)}>+ Nova tecnologia</Button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{technologies.map((technology) => <Card key={technology.id}><div className="mb-5 flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl font-black text-white" style={{ backgroundColor: technology.color }}>{technology.name.slice(0, 2).toUpperCase()}</span><div><h2 className="font-bold text-slate-950 dark:text-white">{technology.name}</h2><span className="text-xs text-slate-400">{categoryLabel[technology.category]}</span></div></div><Button size="sm" variant="ghost" className="text-rose-600" onClick={() => deleteTechnology(technology.id)}>×</Button></div><ProgressBar value={technology.proficiency} label="Proficiência" /><p className="mt-4 text-sm leading-6 text-slate-500">{technology.notes}</p></Card>)}</div><Modal open={formOpen} title="Nova tecnologia" onClose={() => setFormOpen(false)}><TechnologyForm onCancel={() => setFormOpen(false)} onSubmit={(data) => { addTechnology(data); setFormOpen(false) }} /></Modal></div>
}

export { categoryLabel }
