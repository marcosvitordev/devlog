import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { DevLogProvider } from './context/DevLogContext'
import { ErrorBoundary } from './components/ErrorBoundary'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary><DevLogProvider><App /></DevLogProvider></ErrorBoundary>
  </StrictMode>,
)
