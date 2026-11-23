import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom' 
import { useState } from 'react'  
import Login from './pages/Login.jsx'
import Buscador from './pages/Buscador.jsx'
import Header from './componentes/Header.jsx'
import Inicio from './pages/Inicio.jsx'
import Register from './pages/register.jsx'
import './App.css'


function App() {

  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/buscador" element={<Buscador />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
