import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ensureCurrentDataEpoch } from './lib/syncEngine'
import App from './App.tsx'

ensureCurrentDataEpoch()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
