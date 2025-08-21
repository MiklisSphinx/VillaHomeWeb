import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './FirstPage.css'
import './Minimalist.css'
import './SecondPage.css'
import './ThirdPage.jsx'
import './ThirdPage.css'
import './LastPage.jsx'
import './LastPage.css'
import './Footer.jsx'
import './Footer.css'
import './CopyRIght.jsx'
import './CopyRIght.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
