import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import UseMemoExamples from './components/UseMemoExamples.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseMemoExamples/>
  </StrictMode>,
)
