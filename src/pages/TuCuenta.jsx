import GestionRepasos from '../componentes/GestionRepasos.jsx';
import './Buscador.css';

function TuCuenta() {
  return (
    <main className="search-page">
      <section className="search-card">
        <p className="search-eyebrow">Tu espacio de estudio</p>
        <h1>Tu Cuenta</h1>
        <p className="search-description">Administra los repasos disponibles en el buscador.</p>
        <GestionRepasos />
      </section>
    </main>
  );
}

export default TuCuenta;
