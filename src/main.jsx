import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Servicios from './pages/Servicios.jsx'
import APIPage from './pages/API.jsx'

import Home from './pages/Home.jsx'
import Contacto from './pages/Contacto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/Lenguaje4-TP5">
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />           
          <Route path="contacto" element={<Contacto />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="api" element={<APIPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

