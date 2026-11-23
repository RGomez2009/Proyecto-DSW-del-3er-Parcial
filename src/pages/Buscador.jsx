import { useState } from 'react';

function Buscador() {

  const [busqueda, setBusqueda] = useState('');

  return (
    <main>
      <h1>Buscador de Repasos</h1>

      <p>Encuentra los repasos que necesitas.</p>

      <input
        type="text"
        placeholder="Escribe el nombre del tema..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <button>Buscar</button>
    </main>
  );
}

export default Buscador;