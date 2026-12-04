import { useRepasos } from '../hooks/useRepasos.js';
import './GestionRepasos.css';

function GestionRepasos() {
  const { repasos, error, eliminarRepaso } = useRepasos();

  if (error) {
    return <p className="account-reviews-error" role="alert">{error}</p>;
  }

  if (repasos.length === 0) {
    return <p className="account-reviews-message">Ya no hay repasos disponibles.</p>;
  }

  return (
    <ul className="account-reviews">
      {repasos.map((repaso) => (
        <li className="account-review" key={repaso.id}>
          <div className="account-review-info">
            <h2>{repaso.nombre}</h2>
            <a href={repaso.url} target="_blank" rel="noopener noreferrer">
              Abrir repaso
            </a>
          </div>
          <button
            type="button"
            className="account-review-delete"
            aria-label={`Eliminar ${repaso.nombre}`}
            onClick={() => eliminarRepaso(repaso.id)}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GestionRepasos;
