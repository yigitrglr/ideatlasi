import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { restoreSpaPath } from './lib/spaRedirect'
import './index.css'

restoreSpaPath()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
