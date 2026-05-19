import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "react-datetime/css/react-datetime.css";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
