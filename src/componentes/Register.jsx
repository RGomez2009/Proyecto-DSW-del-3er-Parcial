// Creamos el componente Registro, que representa la página
// donde los usuarios pueden crear una cuenta.
function Registro() {
  return (
    // Elemento principal que contiene todo el contenido de la página.
    <main>

      {/* Título principal de la página de registro */}
      <h1>Crear una cuenta</h1>

      {/* Mensaje de bienvenida que invita al usuario a unirse */}
      <p>Únete a CEDIfunde Conocimiento</p>

      {/* Formulario donde el usuario ingresará sus datos personales */}
      <form>

        {/* Campo para ingresar el nombre completo del usuario */}
        <input
          type="text" // Permite ingresar texto.
          placeholder="Nombre completo" // Muestra un texto de referencia dentro del campo.
        />

        {/* Campo para ingresar el correo electrónico */}
        <input
          type="email" // Permite ingresar una dirección de correo electrónico.
          placeholder="Correo electrónico" // Indica qué dato debe ingresar el usuario.
        />

        {/* Campo para crear una contraseña */}
        <input
          type="password" // Oculta los caracteres que escribe el usuario.
          placeholder="Contraseña" // Indica que debe ingresar una contraseña.
        />

        {/* Campo para volver a escribir la contraseña y confirmarla */}
        <input
          type="password" // Oculta los caracteres ingresados.
          placeholder="Confirmar contraseña" // Solicita repetir la contraseña.
        />

        {/* Botón que permite enviar el formulario de registro */}
        <button type="submit">
          Registrarse
        </button>

      </form>
    </main>
  );
}

// Exportamos el componente Registro para poder utilizarlo
// en otras partes de la aplicación, como en App.jsx.
export default Registro;
