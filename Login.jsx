// Importamos el hook useState de React para manejar estados
import { useState } from 'react';

// Creamos y exportamos el componente Login.
// Recibe la función irA como propiedad para cambiar de pantalla.
export default function Login({ irA }) {

  // Creamos el estado email para guardar el correo electrónico.
  // setEmail permite actualizar su valor.
  const [email, setEmail] = useState('');

  // Creamos el estado password para guardar la contraseña.
  // setPassword permite actualizar su valor.
  const [password, setPassword] = useState('');

  // Función que se ejecuta cuando el usuario envía el formulario.
  const manejarSubmit = (e) => {

    // Evita que la página se recargue al enviar el formulario.
    e.preventDefault();

    // Muestra una alerta con el correo electrónico ingresado.
    alert(`Iniciando sesión con: ${email}`);

    // Llama a la función irA para cambiar a la pantalla de inicio.
    irA('inicio');
  };

  // Retornamos la estructura visual del componente.
  return (
    // Sección principal que contiene toda la pantalla de inicio de sesión.
    <section className="vista">

      {/* Título principal de la pantalla */}
      <h1>Login</h1>

      {/* Texto que indica al usuario qué debe hacer */}
      <p className="subtitulo-form">Ingresa tus datos</p>

      {/* Formulario que ejecuta manejarSubmit cuando se envía */}
      <form className="formulario" onSubmit={manejarSubmit}>

        {/* Campo para ingresar el correo electrónico */}
        <input
          type="email" // Define que el campo debe recibir un correo electrónico.
          placeholder="Correo electrónico..." // Texto de ejemplo dentro del campo.
          value={email} // Vincula el campo con el estado email.
          onChange={(e) => setEmail(e.target.value)} // Actualiza el correo cuando el usuario escribe.
          required // Hace obligatorio llenar este campo.
        />

        {/* Campo para ingresar la contraseña */}
        <input
          type="password" // Oculta los caracteres de la contraseña.
          placeholder="Contraseña..." // Texto de ejemplo dentro del campo.
          value={password} // Vincula el campo con el estado password.
          onChange={(e) => setPassword(e.target.value)} // Actualiza la contraseña cuando el usuario escribe.
          required // Hace obligatorio llenar este campo.
        />

        {/* Botón que envía el formulario */}
        <button type="submit" className="btn-primario btn-submit">
          Ingresar
        </button>

      </form>
    </section>
  );
}
