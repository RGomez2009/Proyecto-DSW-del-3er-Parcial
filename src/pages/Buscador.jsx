import BuscadorRepasos from '../componentes/BuscadorRepasos.jsx';
import './Buscador.css';

function Buscador() {
  return (
    <main className="search-page">
      <section className="search-card">
        <p className="search-eyebrow">Descubre nuevos repasos.</p>
        <h1>Buscador de Repasos</h1>
        <p className="search-description">Encuentra los repasos que necesitas.</p>
        <BuscadorRepasos />
      </section>
    </main>
  );
}

export default Buscador;
