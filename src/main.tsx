import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './config'   // applies baseline before any scenario module loads
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
