// Importamos StrictMode de React para activar herramientas
// que ayudan a detectar posibles errores durante el desarrollo.
import { StrictMode } from 'react'

// Importamos createRoot de React DOM para crear el punto
// donde se mostrará la aplicación dentro del documento HTML.
import { createRoot } from 'react-dom/client'

// Importamos los estilos CSS generales de la página web.
import './index.css'

// Importamos el componente principal de toda la aplicación.
import App from './App.jsx'


// Buscamos en el documento HTML el elemento que tiene el ID "root".
// Después, creamos la raíz de React y renderizamos la aplicación.
createRoot(document.getElementById('root')).render(

  // StrictMode ayuda a identificar problemas potenciales
  // y comportamientos incorrectos durante el desarrollo.
  <StrictMode>

    {/* Mostramos el componente principal que contiene toda la página web */}
    <App />

  </StrictMode>,

)
