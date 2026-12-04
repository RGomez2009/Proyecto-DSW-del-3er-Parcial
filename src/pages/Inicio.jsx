import { Link } from 'react-router-dom';
import './Inicio.css'; // Asegúrate de importar el archivo CSS

export function Inicio() {
  return (
    <main className="hero-container">
      <p className="hero-subtitle">Matemáticas para todos</p>

      <h1 className="hero-title">
        <span className="title-small">CEDIfunde</span>
        <span className="title-large">Conocimiento</span>
      </h1>

      <div className="hero-buttons">
        <Link to="/buscador" className="btn-gradient">
          Explorar temas nuevos
        </Link>
        <Link to="/register" className="btn-gradient">
          Unete a la comunidad
        </Link>
      </div>
    </main>
  );
}

export default Inicio;
