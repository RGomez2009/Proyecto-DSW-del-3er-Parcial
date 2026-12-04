
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const navigate = useNavigate();

  const iniciarSesion = (e) => {
    e.preventDefault();

    setMensaje("Has iniciado sesión exitosamente");
  };

  return (
    <main className="auth-page">
      <section className="auth-card auth-card--login">
        <h1>Login</h1>
        <p className="auth-subtitle">Ingresa tus datos</p>

        <Link className="auth-switch auth-switch--top" to="/register">
          Register instead
        </Link>

        <form className="auth-form" onSubmit={iniciarSesion}>
          <input
            type="email"
            placeholder="Correo electrónico..."
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-submit" onClick={()=> navigate("/")}>
            Ingresar
          </button>

          {mensaje && (
            <p className="mensaje" role="status">
              {mensaje}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Login;
