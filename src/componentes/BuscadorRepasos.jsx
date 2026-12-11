// Importamos useState de React para crear y controlar estados dentro del componente.
import { useState } from 'react';

// Importamos el hook personalizado que permite obtener la lista de repasos.
import { useRepasos } from '../hooks/useRepasos.js';

// Importamos los estilos CSS del buscador de repasos.
import './BuscadorRepasos.css';


// Creamos una función para normalizar los textos y facilitar las búsquedas.
function normalizarTexto(texto) {
  return texto

    // Separa las letras de sus acentos para poder compararlas sin distinguirlos.
    .normalize('NFD')

    // Elimina los acentos y otros signos diacríticos.
    .replace(/[\u0300-\u036f]/g, '')

    // Convierte todo el texto a minúsculas.
    .toLowerCase()

    // Elimina los espacios que sobran al inicio y al final.
    .trim();
}


// Creamos el componente BuscadorRepasos, encargado de permitir
// que el usuario encuentre y seleccione un repaso.
function BuscadorRepasos() {

  // Estado que almacena el texto que escribe el usuario en el buscador.
  const [busqueda, setBusqueda] = useState('');

  // Estado que controla si las sugerencias de búsqueda están abiertas o cerradas.
  const [sugerenciasAbiertas, setSugerenciasAbiertas] = useState(false);

  // Estado que guarda la posición de la sugerencia actualmente seleccionada.
  const [indiceActivo, setIndiceActivo] = useState(0);

  // Estado que almacena el repaso que el usuario ha seleccionado.
  // Inicialmente no hay ningún repaso seleccionado.
  const [repasoSeleccionado, setRepasoSeleccionado] = useState(null);

  // Obtenemos la lista de repasos y los posibles errores mediante el hook useRepasos.
  const { repasos, error } = useRepasos();


  // Filtramos los repasos para mostrar solamente aquellos
  // cuyo nombre coincide con el texto que escribió el usuario.
  const coincidencias = repasos.filter((repaso) =>
    normalizarTexto(repaso.nombre).includes(normalizarTexto(busqueda))
  );


  // Función que se ejecuta cuando el usuario selecciona un repaso.
  function seleccionarRepaso(repaso) {

    // Colocamos el nombre del repaso seleccionado en el buscador.
    setBusqueda(repaso.nombre);

    // Guardamos el repaso seleccionado en su estado correspondiente.
    setRepasoSeleccionado(repaso);

    // Cerramos la lista de sugerencias.
    setSugerenciasAbiertas(false);
  }


  // Función encargada de controlar las teclas del teclado
  // para facilitar la navegación entre las sugerencias.
  function manejarTeclas(event) {

    // Si el usuario presiona la flecha hacia abajo,
    // avanzamos a la siguiente sugerencia.
    if (event.key === 'ArrowDown' && sugerenciasAbiertas && coincidencias.length > 0) {

      // Evitamos que la página realice su comportamiento predeterminado.
      event.preventDefault();

      // Aumentamos el índice para seleccionar la siguiente sugerencia.
      // El operador % permite regresar al inicio cuando llegamos al final.
      setIndiceActivo((indice) => (indice + 1) % coincidencias.length);

    // Si el usuario presiona la flecha hacia arriba,
    // retrocedemos a la sugerencia anterior.
    } else if (event.key === 'ArrowUp' && sugerenciasAbiertas && coincidencias.length > 0) {

      // Evitamos el comportamiento predeterminado del teclado.
      event.preventDefault();

      // Disminuimos el índice y, si llegamos al inicio,
      // regresamos a la última sugerencia.
      setIndiceActivo((indice) => (indice - 1 + coincidencias.length) % coincidencias.length);

    // Si el usuario presiona Enter, seleccionamos la sugerencia activa.
    } else if (event.key === 'Enter' && sugerenciasAbiertas && coincidencias.length > 0) {

      // Evitamos que se envíe un formulario u ocurra otra acción predeterminada.
      event.preventDefault();

      // Seleccionamos el repaso correspondiente al índice activo.
      // Si no existe, seleccionamos el primero de la lista.
      seleccionarRepaso(coincidencias[indiceActivo] || coincidencias[0]);

    // Si el usuario presiona Escape, cerramos las sugerencias.
    } else if (event.key === 'Escape') {
      setSugerenciasAbiertas(false);
    }
  }


  // Retornamos todos los elementos visuales del buscador.
  return (
    <>

      {/* Contenedor principal de los controles de búsqueda */}
      <div className="search-controls">

        {/* Contenedor del campo de búsqueda y sus sugerencias */}
        <div className="search-input-wrapper">

          {/* Campo donde el usuario escribe el nombre del tema que desea buscar */}
          <input
            type="text" // Define que el campo permite ingresar texto.

            role="combobox" // Indica que es un campo de búsqueda con opciones sugeridas.

            aria-label="Nombre del tema" // Proporciona un nombre accesible al campo.

            aria-autocomplete="list" // Indica que se muestran sugerencias en forma de lista.

            // Indica si las sugerencias están abiertas y existen coincidencias.
            aria-expanded={sugerenciasAbiertas && coincidencias.length > 0}

            // Relaciona el campo de búsqueda con la lista de sugerencias.
            aria-controls="repasos-sugeridos"

            // Identifica cuál sugerencia está activa para las herramientas de accesibilidad.
            aria-activedescendant={
              sugerenciasAbiertas && coincidencias.length > 0
                ? `repaso-option-${indiceActivo}`
                : undefined
            }

            placeholder="Escribe el nombre del tema..." // Texto de referencia dentro del buscador.

            value={busqueda} // Vincula el campo con el estado busqueda.

            disabled={Boolean(error)} // Desactiva el buscador si existe algún error.

            // Se ejecuta cada vez que el usuario escribe.
            onChange={(event) => {

              // Actualizamos el texto de búsqueda.
              setBusqueda(event.target.value);

              // Quitamos cualquier repaso que estuviera seleccionado anteriormente.
              setRepasoSeleccionado(null);

              // Reiniciamos el índice de las sugerencias.
              setIndiceActivo(0);

              // Mostramos las sugerencias disponibles.
              setSugerenciasAbiertas(true);
            }}

            // Abrimos las sugerencias cuando el usuario entra al campo.
            onFocus={() => setSugerenciasAbiertas(true)}

            // Cerramos las sugerencias cuando el campo pierde el enfoque.
            onBlur={() => setSugerenciasAbiertas(false)}

            // Ejecutamos la función que controla las teclas del teclado.
            onKeyDown={manejarTeclas}
          />

          {/* Mostramos las sugerencias solamente cuando están abiertas
              y existen resultados que coinciden con la búsqueda. */}
          {sugerenciasAbiertas && coincidencias.length > 0 && (

            // Contenedor que agrupa todas las sugerencias disponibles.
            <div className="search-suggestions" id="repasos-sugeridos" role="listbox">

              {/* Recorremos las coincidencias para mostrar cada repaso como sugerencia. */}
              {coincidencias.map((repaso, indice) => (

                <div

                  // Aplicamos una clase adicional cuando la sugerencia está activa.
                  className={`search-suggestion${indice === indiceActivo ? ' is-active' : ''}`}

                  // Asignamos un identificador único según la posición de la sugerencia.
                  id={`repaso-option-${indice}`}

                  // Utilizamos el nombre del repaso como identificador para React.
                  key={repaso.nombre}

                  // Indica que cada elemento representa una opción de la lista.
                  role="option"

                  // Indica si esta sugerencia es la que está seleccionada actualmente.
                  aria-selected={indice === indiceActivo}

                  // Evita que el campo de búsqueda pierda el enfoque
                  // antes de que se ejecute la selección.
                  onMouseDown={(event) => event.preventDefault()}

                  // Actualiza el índice activo cuando el cursor pasa sobre una sugerencia.
                  onMouseEnter={() => setIndiceActivo(indice)}

                  // Selecciona el repaso cuando el usuario hace clic.
                  onClick={() => seleccionarRepaso(repaso)}
                >

                  {/* Mostramos el nombre del repaso como sugerencia */}
                  {repaso.nombre}

                </div>
              ))}
            </div>
          )}

          {/* Si el usuario escribió algo y no existen coincidencias,
              mostramos un mensaje indicando que no hay resultados. */}
          {sugerenciasAbiertas && busqueda.trim() && coincidencias.length === 0 && (
            <p className="search-no-results" role="status">
              No se encontraron repasos.
            </p>
          )}

        </div>
      </div>


      {/* Si existe un error al obtener los repasos,
          mostramos el mensaje correspondiente. */}
      {error && (
        <p className="search-storage-error" role="alert">
          {error}
        </p>
      )}


      {/* Si el usuario seleccionó un repaso,
          mostramos su información y el enlace para abrirlo. */}
      {repasoSeleccionado && (

        <div className="search-selected" role="status">

          {/* Mostramos el nombre del repaso que fue seleccionado */}
          <p>
            Repaso seleccionado: <strong>{repasoSeleccionado.nombre}</strong>
          </p>

          {/* Enlace que permite acceder directamente al repaso seleccionado */}
          <a
            className="search-review-link"

            // Utilizamos la dirección URL almacenada en el repaso.
            href={repasoSeleccionado.url}

            // Abrimos el repaso en una pestaña nueva.
            target="_blank"

            // Agregamos medidas de seguridad para los enlaces externos.
            rel="noopener noreferrer"
          >
            Ir al repaso de {repasoSeleccionado.nombre}
          </a>

        </div>
      )}

    </>
  );
}


// Exportamos el componente BuscadorRepasos para utilizarlo
// en otras partes de la aplicación.
export default BuscadorRepasos;
