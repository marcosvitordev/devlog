import type { Page } from '../../types'

const items: { page: Page; label: string; icon: string }[] = [
  { page: 'dashboard', label: 'Visão geral', icon: '⌂' },
  { page: 'projects', label: 'Projetos', icon: '◇' },
  { page: 'journal', label: 'Diário', icon: '✎' },
  { page: 'technologies', label: 'Tecnologias', icon: '⌘' },
  { page: 'statistics', label: 'Estatísticas', icon: '↗' },
]

interface SidebarProps {
  page: Page
  onNavigate: (page: Page) => void
}

export function Sidebar({ page, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white p-5 lg:block dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-9 flex items-center gap-3 px-2">
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 font-black text-white">D</span>
        <div><strong className="block text-slate-950 dark:text-white">DevLog</strong><span className="text-xs text-slate-400">Activity Journal</span></div>
      </div>
      <nav aria-label="Navegação principal" className="space-y-1">
        {items.map((item) => (
          <button key={item.page} onClick={() => onNavigate(item.page)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${page === item.page ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'}`}>
            <span aria-hidden="true" className="w-5 text-center text-lg">{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export { items as navigationItems }
