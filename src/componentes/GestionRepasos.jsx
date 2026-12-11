// Importamos el hook personalizado useRepasos, que permite
// obtener y administrar los repasos disponibles.
import { useRepasos } from '../hooks/useRepasos.js';

// Importamos los estilos CSS que controlan la apariencia
// de la sección de gestión de repasos.
import './GestionRepasos.css';

// Creamos el componente GestionRepasos, encargado de mostrar
// y administrar los repasos del usuario.
function GestionRepasos() {

  // Utilizamos el hook useRepasos para obtener tres elementos:
  // repasos: lista de repasos disponibles.
  // error: mensaje de error, si ocurre algún problema.
  // eliminarRepaso: función que permite eliminar un repaso.
  const { repasos, error, eliminarRepaso } = useRepasos();

  // Comprobamos si existe algún error.
  // Si lo hay, mostramos un mensaje de alerta y detenemos la ejecución
  // del resto del componente.
  if (error) {
    return (
      <p className="account-reviews-error" role="alert">
        {error}
      </p>
    );
  }

  // Comprobamos si la lista de repasos está vacía.
  // Si no hay repasos disponibles, mostramos un mensaje al usuario.
  if (repasos.length === 0) {
    return (
      <p className="account-reviews-message">
        Ya no hay repasos disponibles.
      </p>
    );
  }

  // Si no existen errores y hay repasos disponibles,
  // mostramos la lista con todos sus elementos.
  return (
    <ul className="account-reviews">

      {/* Utilizamos map() para recorrer la lista de repasos
          y generar un elemento visual para cada uno. */}
      {repasos.map((repaso) => (

        // Cada repaso se representa mediante un elemento de lista.
        // key={repaso.id} permite a React identificar cada elemento.
        <li className="account-review" key={repaso.id}>

          {/* Contenedor que agrupa la información de cada repaso */}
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

          {/* Botón que permite eliminar el repaso seleccionado */}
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
