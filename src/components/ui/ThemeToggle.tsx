import type { Theme } from '../../hooks/useTheme'

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-2xl border border-slate-200 bg-white text-xl shadow-lg transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800" aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'} title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}>
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}
