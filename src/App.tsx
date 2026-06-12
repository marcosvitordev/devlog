import { useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import type { Page } from './types'
import { Dashboard } from './pages/Dashboard'
import { Projects } from './pages/Projects'
import { Journal } from './pages/Journal'
import { Technologies } from './pages/Technologies'
import { Statistics } from './pages/Statistics'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')
  return (
    <AppShell page={page} onNavigate={setPage}>
      {page === 'dashboard' ? <Dashboard /> : page === 'projects' ? <Projects /> : page === 'journal' ? <Journal /> : page === 'technologies' ? <Technologies /> : page === 'statistics' ? <Statistics /> : <div className="py-16 text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Developer Activity Journal</p>
        <h2 className="text-4xl font-black text-slate-950 dark:text-white">Estatísticas em construção</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">Registre o que você constrói, aprende e explora em um só lugar.</p>
      </div>}
    </AppShell>
  )
}
