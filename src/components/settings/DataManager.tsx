import { useRef, useState, type ChangeEvent } from 'react'
import { useDevLog } from '../../context/DevLogContext'
import type { DevLogBackup } from '../../types'
import { Button } from '../ui/Button'

export function DataManager() {
  const { projects, entries, technologies, restoreBackup } = useDevLog()
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const exportData = () => {
    const backup: DevLogBackup = { version: 1, exportedAt: new Date().toISOString(), projects, entries, technologies }
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `devlog-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }
  const importData = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const candidate = JSON.parse(await file.text()) as Partial<DevLogBackup>
      if (candidate.version !== 1 || !Array.isArray(candidate.projects) || !Array.isArray(candidate.entries) || !Array.isArray(candidate.technologies)) throw new Error('invalid backup')
      restoreBackup(candidate as DevLogBackup)
      setError('')
    } catch { setError('O arquivo selecionado não é um backup válido do DevLog.') }
    event.target.value = ''
  }
  return <div><p className="mb-4 text-sm leading-6 text-slate-500">Exporte todos os dados em JSON ou restaure um backup criado pelo DevLog.</p><div className="flex flex-wrap gap-3"><Button variant="secondary" onClick={exportData}>Exportar JSON</Button><Button variant="secondary" onClick={() => inputRef.current?.click()}>Importar backup</Button><input ref={inputRef} type="file" accept="application/json,.json" className="hidden" onChange={importData} /></div>{error && <p role="alert" className="mt-3 text-sm text-rose-600">{error}</p>}</div>
}
