import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const registrar = (event) => {
    event.preventDefault();
    setMensaje("Te has registrado exitosamente, bienvenido");
  };

  return (
    <main className="auth-page">
      <section className="auth-card auth-card--register">
        <h1>Register</h1>
        <p className="auth-subtitle">¡Crea tu cuenta hoy mismo!</p>

        <form className="auth-form register-form" onSubmit={registrar}>
          <input type="email" placeholder="Correo electrónico..." required />
          <input type="password" placeholder="Contraseña..." required />
          <button type="submit" className="auth-submit" onClick={()=> navigate("/Login")}>
            Crear cuenta
          </button>
          {mensaje && <p className="mensaje" role="status">{mensaje}</p>}
        </form>
      </section>
    </main>
  );
}

export default Register;
