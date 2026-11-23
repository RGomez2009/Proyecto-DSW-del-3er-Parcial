
import React, { useState } from "react";

function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo,
          password,
        }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        localStorage.setItem("token", datos.token);
        window.location.href = "/inicio";
      } else {
        setMensaje(datos.mensaje || "Correo o contraseña incorrectos");
      }

    } catch (error) {
      setMensaje("No se pudo conectar con el servidor");
    }
  };

  return (
    <div className="pagina">

      {/* ÚNICA BARRA DE NAVEGACIÓN */}
      <nav className="navbar">

        <div className="nav-buttons">
          <button onClick={() => window.location.href = "/register"}>
            Register Instead
          </button>
        </div>
      </nav>

      <header className="header-login">
        <h1>Login</h1>
      </header>

      <main className="login-container">
        <h2>Ingresa tus datos</h2>

        <form onSubmit={iniciarSesion}>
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

          <button type="submit">
            Ingresar
          </button>

          {mensaje && <p className="mensaje">{mensaje}</p>}
        </form>
      </main>

    </div>
  );
}

export default Login;