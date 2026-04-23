import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/Login/index.tsx'
import { GlobalStyles } from './styles/global.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyles />
    <App />
  </StrictMode>,
)
