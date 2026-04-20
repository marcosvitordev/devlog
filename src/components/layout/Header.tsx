import type { Page } from '../../types'

const titles: Record<Page, string> = {
  dashboard: 'Visão geral', projects: 'Projetos', journal: 'Diário de desenvolvimento', technologies: 'Tecnologias', statistics: 'Estatísticas',
}

export function Header({ page }: { page: Page }) {
  return (
    <header className="mb-7 flex items-center justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">DevLog</p>
        <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">{titles[page]}</h1>
      </div>
      <div className="hidden text-right sm:block"><p className="text-sm font-semibold">Continue construindo.</p><p className="text-xs text-slate-400">Cada registro conta.</p></div>
    </header>
  )
}
