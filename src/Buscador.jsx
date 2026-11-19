
import React, { useState } from "react";

function Buscador() {
  const [texto, setTexto] = useState("");

  const buscar = (e) => {
    e.preventDefault();
    console.log(texto);
  };

  return (
    <form onSubmit={buscar}>
      <input type="text" placeholder="Buscar..." value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button type="submit">Buscar</button>
    </form>
  );
}

export default Buscador;
