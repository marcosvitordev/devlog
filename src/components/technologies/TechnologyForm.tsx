import { useState, type FormEvent } from 'react'
import type { Technology, TechnologyCategory } from '../../types'
import { Button } from '../ui/Button'

export type TechnologyInput = Pick<Technology, 'name' | 'category' | 'proficiency' | 'notes' | 'color'>

export function TechnologyForm({ onSubmit, onCancel }: { onSubmit: (data: TechnologyInput) => void; onCancel: () => void }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<TechnologyCategory>('frontend')
  const [proficiency, setProficiency] = useState(50)
  const [notes, setNotes] = useState('')
  const [color, setColor] = useState('#6366f1')
  const field = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800'
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit({ name: name.trim(), category, proficiency, notes: notes.trim(), color }) }
  return <form onSubmit={submit} className="space-y-4"><label className="block text-sm font-semibold">Nome<input required maxLength={40} value={name} onChange={(event) => setName(event.target.value)} className={field} /></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Categoria<select value={category} onChange={(event) => setCategory(event.target.value as TechnologyCategory)} className={field}><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="database">Banco de dados</option><option value="devops">DevOps</option><option value="tool">Ferramenta</option><option value="other">Outro</option></select></label><label className="block text-sm font-semibold">Cor<input type="color" value={color} onChange={(event) => setColor(event.target.value)} className={`${field} h-11 p-1`} /></label></div><label className="block text-sm font-semibold">Proficiência: {proficiency}%<input type="range" min="0" max="100" value={proficiency} onChange={(event) => setProficiency(Number(event.target.value))} className="mt-3 w-full accent-indigo-600" /></label><label className="block text-sm font-semibold">Anotações<textarea rows={3} maxLength={300} value={notes} onChange={(event) => setNotes(event.target.value)} className={field} /></label><div className="flex justify-end gap-3"><Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button><Button type="submit">Adicionar tecnologia</Button></div></form>
}
