import { useState, type ReactNode } from 'react'
import type { Page } from '../../types'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { navigationItems } from './Sidebar'
import { useTheme } from '../../hooks/useTheme'
import { ThemeToggle } from '../ui/ThemeToggle'
import { GlobalSearch } from '../search/GlobalSearch'

export function AppShell({ children, page, onNavigate }: { children: ReactNode; page: Page; onNavigate: (page: Page) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const navigate = (nextPage: Page) => { onNavigate(nextPage); setMobileOpen(false) }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <Sidebar page={page} onNavigate={onNavigate} />
      <button className="fixed right-4 top-4 z-50 grid size-11 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm lg:hidden dark:border-slate-700 dark:bg-slate-900" aria-label="Abrir menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>☰</button>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)}><nav aria-label="Navegação móvel" className="h-full w-72 bg-white p-5 pt-20 shadow-xl dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>{navigationItems.map((item) => <button key={item.page} onClick={() => navigate(item.page)} className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold ${page === item.page ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300' : ''}`}><span>{item.icon}</span>{item.label}</button>)}</nav></div>}
      <main className="p-4 sm:p-6 lg:ml-64 lg:p-8"><div className="mx-auto max-w-7xl"><div className="mb-3 flex justify-end pr-14 lg:pr-0"><GlobalSearch onNavigate={navigate} /></div><Header page={page} />{children}</div></main>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
    </div>
  )
}
