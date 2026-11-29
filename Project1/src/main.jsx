import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ImageUpload from './assets/Heropage/ImageUpload.jsx'
import ImageList from './assets/Heropage/ImageList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />   
   
  </StrictMode>,
)
