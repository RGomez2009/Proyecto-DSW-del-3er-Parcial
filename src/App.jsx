import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Buscador from './pages/Buscador.jsx'
import TuCuenta from './pages/TuCuenta.jsx'
import Header from './componentes/Header.jsx'
import Inicio from './pages/Inicio.jsx'
import About from './pages/About.jsx'
import Register from './pages/Register.jsx'
import './App.css'


function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/buscador" element={<Buscador />} />
        <Route path="/tu-cuenta" element={<TuCuenta />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App
