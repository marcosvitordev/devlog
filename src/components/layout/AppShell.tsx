import type { ReactNode } from 'react'
import type { Page } from '../../types'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function AppShell({ children, page, onNavigate }: { children: ReactNode; page: Page; onNavigate: (page: Page) => void }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <Sidebar page={page} onNavigate={onNavigate} />
      <main className="p-4 sm:p-6 lg:ml-64 lg:p-8"><div className="mx-auto max-w-7xl"><Header page={page} />{children}</div></main>
    </div>
  )
}
