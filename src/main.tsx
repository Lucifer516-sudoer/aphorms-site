import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './styles/tokens.css'
import './styles/global.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root container #root is missing from index.html')
}

// Signals that scripting is running. The scroll-reveal rules in global.css
// only apply under this class, so with JS off nothing is ever hidden.
document.documentElement.classList.add('has-js')

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
