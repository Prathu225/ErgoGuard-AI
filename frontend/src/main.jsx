import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts. Only the weights used in the Figma design are loaded.
import '@fontsource/mulish/600.css'
import '@fontsource/mulish/700.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/600.css'
import '@fontsource/instrument-sans/700.css'
import '@fontsource/spline-sans-mono/500.css'
import '@fontsource/spline-sans-mono/600.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
