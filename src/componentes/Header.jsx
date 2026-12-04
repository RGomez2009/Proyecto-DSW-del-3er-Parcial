import { Link } from "react-router-dom";
import "./header.css";

function Header() {
    return (
        <header className="header">

            <h1 className="logo">CEDIFUNDE</h1>

            <nav className="menu">
                <Link to="/" className="linkHome">Home</Link>
                <Link to="/buscador">Buscar</Link>
                <Link to="/tu-cuenta">Tu Cuenta</Link>
                <Link to="/about">About</Link>
                <Link to="/login">Log In</Link>
                <Link to="/register" className="btnRegister">Register</Link>
            </nav>

        </header>
    );
}

export default Header;