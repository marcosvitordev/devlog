import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from './ui/Button'

interface State { failed: boolean }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State { return { failed: true } }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('DevLog rendering error', error, info.componentStack)
  }

  render() {
    if (this.state.failed) return <main className="grid min-h-screen place-items-center bg-slate-50 p-6 dark:bg-slate-950"><section className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"><span className="text-4xl">⚠</span><h1 className="mt-4 text-xl font-bold dark:text-white">Algo não saiu como esperado</h1><p className="my-4 text-sm leading-6 text-slate-500">Seus dados continuam salvos neste navegador. Recarregue a aplicação para tentar novamente.</p><Button onClick={() => window.location.reload()}>Recarregar</Button></section></main>
    return this.props.children
  }
}
