import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom' 
import { useState } from 'react'  
import Login from '../Login.jsx'
import Buscador from './pages/Buscador.jsx'
import Header from './componentes/Header.jsx'
import Inicio from './pages/Inicio.jsx'
import './App.css'


function App() {

  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/buscador" element={<Buscador />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
