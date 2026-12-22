import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
// Built pages arrive as finished HTML; the dev server starts empty
if (root.firstElementChild) hydrateRoot(root, app)
else {
  root.textContent = ''
  createRoot(root).render(app)
}
