import type { InputHTMLAttributes, ReactNode } from 'react'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
  trailing?: ReactNode
}

export function Field({ label, hint, error, trailing, className = '', id, ...props }: FieldProps) {
  const fieldId = id ?? `field-${props.name ?? label.toLowerCase().replace(/\s+/g, '-')}`
  const descriptionId = `${fieldId}-description`
  return <label htmlFor={fieldId} className="block text-sm font-semibold text-slate-700 dark:text-slate-200"><span className="flex items-center justify-between gap-2">{label}{trailing}</span><input id={fieldId} aria-invalid={Boolean(error)} aria-describedby={(hint || error) ? descriptionId : undefined} className={`mt-1.5 w-full rounded-xl border bg-white px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:bg-slate-800 dark:focus:ring-indigo-900 ${error ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'} ${className}`} {...props} />{(hint || error) && <span id={descriptionId} className={`mt-1 block text-xs font-normal ${error ? 'text-rose-600' : 'text-slate-400'}`}>{error ?? hint}</span>}</label>
}
