import { useEffect, useState } from 'react'
import { useDevLog } from '../../context/DevLogContext'
import type { Page } from '../../types'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { Modal } from '../ui/Modal'

export function GlobalSearch({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const { projects, entries, technologies } = useDevLog()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])
  const normalized = query.trim().toLowerCase()
  const results = normalized ? [
    ...projects.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(normalized)).map((item) => ({ id: item.id, title: item.name, detail: 'Projeto', page: 'projects' as Page })),
    ...entries.filter((item) => `${item.title} ${item.content} ${item.tags.join(' ')}`.toLowerCase().includes(normalized)).map((item) => ({ id: item.id, title: item.title, detail: 'Atividade', page: 'journal' as Page })),
    ...technologies.filter((item) => `${item.name} ${item.notes}`.toLowerCase().includes(normalized)).map((item) => ({ id: item.id, title: item.name, detail: 'Tecnologia', page: 'technologies' as Page })),
  ].slice(0, 8) : []
  const close = () => { setOpen(false); setQuery('') }
  return <><Button variant="secondary" size="sm" onClick={() => setOpen(true)} aria-label="Abrir pesquisa global">⌕ <span className="hidden sm:inline">Pesquisar</span></Button><Modal open={open} title="Pesquisa global" onClose={close}><input autoFocus type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Projetos, atividades e tecnologias..." className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800" />{normalized && <div className="mt-4 space-y-2">{results.map((result) => <button key={`${result.page}-${result.id}`} className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-left hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-500/10" onClick={() => { onNavigate(result.page); close() }}><span className="font-semibold">{result.title}</span><span className="text-xs text-slate-400">{result.detail}</span></button>)}{results.length === 0 && <EmptyState title="Nada encontrado" description="Tente pesquisar por outro termo." icon="⌕" />}</div>}</Modal></>
}
