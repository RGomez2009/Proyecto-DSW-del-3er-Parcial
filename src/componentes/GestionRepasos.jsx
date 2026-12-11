
import { useRepasos } from '../hooks/useRepasos.js';


import './GestionRepasos.css';


function GestionRepasos() {


  const { repasos, error, eliminarRepaso } = useRepasos();


  if (error) {
    return (
      <p className="account-reviews-error" role="alert">
        {error}
      </p>
    );
  }

  
  if (repasos.length === 0) {
    return (
      <p className="account-reviews-message">
        Ya no hay repasos disponibles.
      </p>
    );
  }


  return (
    <ul className="account-reviews">

      {}
      {repasos.map((repaso) => (

    
        <li className="account-review" key={repaso.id}>

          {}
          <div className="account-review-info">

            {/* Mostramos el nombre del repaso */}
            <h2>{repaso.nombre}</h2>

            {/* Creamos un enlace para abrir el repaso */}
            <a
              href={repaso.url} // Dirección del repaso.
              target="_blank" // Abre el enlace en una pestaña nueva.
              rel="noopener noreferrer" // Mejora la seguridad al abrir enlaces externos.
            >
              Abrir repaso
            </a>

          </div>

          {/}
          <button
            type="button" // Evita que el botón envíe un formulario.
            className="account-review-delete" // Clase CSS para darle estilo.
            aria-label={`Eliminar ${repaso.nombre}`} // Proporciona una descripción accesible del botón.
            onClick={() => eliminarRepaso(repaso.id)} // Ejecuta la función para eliminar el repaso según su ID.
          >
            Eliminar
          </button>

        </li>
      ))}

    </ul>
  );
}

// Exportamos el componente para poder utilizarlo
// en otras partes de la aplicación.
export default GestionRepasos;
