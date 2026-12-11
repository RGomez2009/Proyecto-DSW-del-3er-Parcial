// Importamos Link de React Router DOM para crear enlaces
// que permiten navegar entre las páginas sin recargar el sitio web.
import { Link } from "react-router-dom";

// Importamos los estilos CSS que se aplicarán al encabezado.
import "./header.css";

// Creamos el componente Header, que contiene el encabezado
// y el menú de navegación de la página web.
function Header() {
    return (
        // Elemento principal que representa el encabezado del sitio web.
        <header className="header">

            {/* Nombre o logotipo de la página web */}
            <h1 className="logo">CEDIFUNDE</h1>

            {/* Menú de navegación que contiene los enlaces a las diferentes secciones */}
            <nav className="menu">

                {/* Enlace para regresar a la página principal */}
                <Link to="/" className="linkHome">Home</Link>

                {/* Enlace para acceder a la sección del buscador */}
                <Link to="/buscador">Buscar</Link>

                {/* Enlace para acceder a la cuenta del usuario */}
                <Link to="/tu-cuenta">Tu Cuenta</Link>

                {/* Enlace para consultar información sobre el proyecto */}
                <Link to="/about">About</Link>

                {/* Enlace para acceder a la página de inicio de sesión */}
                <Link to="/login">Log In</Link>

                {/* Enlace para acceder al formulario de registro.
                    La clase btnRegister permite darle un estilo especial al enlace. */}
                <Link to="/register" className="btnRegister">Register</Link>

            </nav>

        </header>
    );
}

// Exportamos el componente Header para poder utilizarlo
// en otras partes de la aplicación, como en App.jsx.
export default Header;
