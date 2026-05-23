// ============================================================
// IMPORTS
// ============================================================
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// ============================================================
// THIS IS THE ROOT THAT RENDERS ALL THE REACT JS CODE AND 
// DISPLAY ALL THE CODE IN THE INDEX.HTML FILE
// ============================================================
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <BrowserRouter>
     <App />
   </BrowserRouter>
  </React.StrictMode>,
)
