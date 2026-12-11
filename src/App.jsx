// Importamos los componentes necesarios de React Router DOM para manejar
// la navegación entre las diferentes páginas de la página web.
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Importamos los componentes correspondientes a cada página.
import Login from './pages/Login.jsx' // Página de inicio de sesión.
import Buscador from './pages/Buscador.jsx' // Página del buscador.
import TuCuenta from './pages/TuCuenta.jsx' // Página del perfil del usuario.
import Header from './componentes/Header.jsx' // Encabezado y menú de navegación.
import Inicio from './pages/Inicio.jsx' // Página principal.
import About from './pages/About.jsx' // Página de información sobre el proyecto.
import Register from './pages/Register.jsx' // Página de registro de usuarios.

// Importamos los estilos generales de la aplicación.
import './App.css'


// Creamos la función principal App, que contiene toda la aplicación.
function App() {
  return (
    // BrowserRouter permite utilizar rutas y navegar entre páginas
    // sin necesidad de recargar completamente el sitio web.
    <BrowserRouter>

      {/* Llamamos al componente que contiene el encabezado y las rutas */}
      <AppContent />

    </BrowserRouter>
  )
}


// Creamos el componente AppContent para organizar
// los elementos visuales y las diferentes rutas de la página.
function AppContent() {
  return (
    <>
      {/* Mostramos el encabezado en todas las páginas */}
      <Header />

      {/* Routes contiene todas las rutas disponibles de la página web */}
      <Routes>

        {/* Ruta principal: muestra la página de inicio */}
        <Route path="/" element={<Inicio />} />

        {/* Ruta para acceder al buscador */}
        <Route path="/buscador" element={<Buscador />} />

        {/* Ruta para acceder a la cuenta del usuario */}
        <Route path="/tu-cuenta" element={<TuCuenta />} />

        {/* Ruta para consultar información sobre el proyecto */}
        <Route path="/about" element={<About />} />

        {/* Ruta para iniciar sesión */}
        <Route path="/login" element={<Login />} />

        {/* Ruta para registrar un nuevo usuario */}
        <Route path="/register" element={<Register />} />

      </Routes>
    </>
  );
}

// Exportamos App para que pueda utilizarse como componente principal
// de la aplicación desde otros archivos.
export default App
