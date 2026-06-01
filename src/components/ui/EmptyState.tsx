import type { ReactNode } from 'react'

export function EmptyState({ title, description, action, icon = '◇' }: { title: string; description: string; action?: ReactNode; icon?: string }) {
  return <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/60"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600 dark:bg-indigo-500/10">{icon}</span><h2 className="mt-4 font-bold text-slate-950 dark:text-white">{title}</h2><p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">{description}</p>{action && <div className="mt-5">{action}</div>}</div>
}
