import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Set initial theme to light mode
const savedTheme = localStorage.getItem('theme-mode') || 'light';
document.documentElement.classList.add(savedTheme + '-theme');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
