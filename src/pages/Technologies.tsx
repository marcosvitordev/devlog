import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { seedTechnologies } from '../data/seed'

const categoryLabel = { frontend: 'Frontend', backend: 'Backend', database: 'Banco de dados', devops: 'DevOps', tool: 'Ferramenta', other: 'Outro' }

export function Technologies() {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 animate-slide-in">{seedTechnologies.map((technology) => <Card key={technology.id}><div className="mb-5 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl font-black text-white" style={{ backgroundColor: technology.color }}>{technology.name.slice(0, 2).toUpperCase()}</span><div><h2 className="font-bold text-slate-950 dark:text-white">{technology.name}</h2><span className="text-xs text-slate-400">{categoryLabel[technology.category]}</span></div></div><ProgressBar value={technology.proficiency} label="Proficiência" /><p className="mt-4 text-sm leading-6 text-slate-500">{technology.notes}</p></Card>)}</div>
}

export { categoryLabel }
