import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom' 
import { useState } from 'react'  
import Login from '../Login.jsx'
import Buscador from './pages/Buscador.jsx'
import './App.css'


function Inicio() {
  const navigate = useNavigate();
  return (
    <main>
      <header>
        <button >
          Log In
          </button>
        <button>Registrarse</button>
      </header>

      <h1>CEDIfunde Conocimiento</h1>

      <div>

      <button onClick={() => navigate('/buscador')}>
      Busca los Repasos que Buscas
      </button>

      </div>
    </main>
  );
}



function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/buscador" element={<Buscador />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
