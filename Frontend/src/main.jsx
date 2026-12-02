import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { SavedProvider } from "./context/SavedContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
<BrowserRouter>
  <SavedProvider>
    <App />
  </SavedProvider>
</BrowserRouter>
    
  </StrictMode>,
)
