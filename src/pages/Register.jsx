import React, { useState } from "react";


function register() {
  return (
    <main>
      <h1>Crear una cuenta</h1>
      <p>Únete a CEDIfunde Conocimiento</p>
      <form>
        <input
          type="text"
          placeholder="Nombre completo"
        />

        <input
          type="email"
          placeholder="Correo electrónico"
        />

        <input
          type="password"
          placeholder="Contraseña"
        />

        <input
          type="password"
          placeholder="Confirmar contraseña"
        />

        <button type="submit">
          Registrarse
        </button>
      </form>

      
    </main>
  );
}

export default register;
