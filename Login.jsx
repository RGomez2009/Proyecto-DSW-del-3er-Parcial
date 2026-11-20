import { useState } from 'react';

export default function Login({ irA }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const manejarSubmit = (e) => {
    e.preventDefault();
    alert(`Iniciando sesión con: ${email}`);
    irA('inicio');
  };

  return (
    <section className="vista">
      <h1>Login</h1>
      <p className="subtitulo-form">Ingresa tus datos</p>
      <form className="formulario" onSubmit={manejarSubmit}>
        <input
          type="email"
          placeholder="Correo electrónico..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn-primario btn-submit">
          Ingresar
        </button>
      </form>
    </section>
  );
}