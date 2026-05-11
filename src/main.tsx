import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { DevLogProvider } from './context/DevLogContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DevLogProvider><App /></DevLogProvider>
  </StrictMode>,
)
