import { useState } from 'react'
import { useDevLog } from '../context/DevLogContext'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { EntryForm } from '../components/journal/EntryForm'
import { Timeline } from '../components/journal/Timeline'

const typeLabel = { code: 'Código', study: 'Estudo', meeting: 'Reunião', review: 'Revisão', note: 'Nota' }

export function Journal() {
  const { entries, projects, addEntry, deleteEntry } = useDevLog()
  const [formOpen, setFormOpen] = useState(false)
  return (
    <div className="space-y-4 animate-slide-in"><div className="flex justify-end"><Button onClick={() => setFormOpen(true)}>+ Nova atividade</Button></div>
      <Timeline entries={entries} onDelete={deleteEntry} />
      <Modal open={formOpen} title="Nova atividade" onClose={() => setFormOpen(false)}><EntryForm projects={projects} onCancel={() => setFormOpen(false)} onSubmit={(data) => { addEntry(data); setFormOpen(false) }} /></Modal>
    </div>
  )
}

export { typeLabel }
