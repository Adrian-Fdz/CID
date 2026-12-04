import './styles.css'
import './typography.css'
import './mobile-menu.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import SmoothScroll from './SmoothScroll'
import { ButtonMotion } from './ActionControls'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <SmoothScroll />
      <ButtonMotion />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
