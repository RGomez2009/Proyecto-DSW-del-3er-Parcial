import { useState } from 'react';
import { useRepasos } from '../hooks/useRepasos.js';
import './BuscadorRepasos.css';

function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function BuscadorRepasos() {
  const [busqueda, setBusqueda] = useState('');
  const [sugerenciasAbiertas, setSugerenciasAbiertas] = useState(false);
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [repasoSeleccionado, setRepasoSeleccionado] = useState(null);
  const { repasos, error } = useRepasos();

  const coincidencias = repasos.filter((repaso) =>
    normalizarTexto(repaso.nombre).includes(normalizarTexto(busqueda))
  );

  function seleccionarRepaso(repaso) {
    setBusqueda(repaso.nombre);
    setRepasoSeleccionado(repaso);
    setSugerenciasAbiertas(false);
  }

  function manejarTeclas(event) {
    if (event.key === 'ArrowDown' && sugerenciasAbiertas && coincidencias.length > 0) {
      event.preventDefault();
      setIndiceActivo((indice) => (indice + 1) % coincidencias.length);
    } else if (event.key === 'ArrowUp' && sugerenciasAbiertas && coincidencias.length > 0) {
      event.preventDefault();
      setIndiceActivo((indice) => (indice - 1 + coincidencias.length) % coincidencias.length);
    } else if (event.key === 'Enter' && sugerenciasAbiertas && coincidencias.length > 0) {
      event.preventDefault();
      seleccionarRepaso(coincidencias[indiceActivo] || coincidencias[0]);
    } else if (event.key === 'Escape') {
      setSugerenciasAbiertas(false);
    }
  }

  return (
    <>
      <div className="search-controls">
        <div className="search-input-wrapper">
          <input
            type="text"
            role="combobox"
            aria-label="Nombre del tema"
            aria-autocomplete="list"
            aria-expanded={sugerenciasAbiertas && coincidencias.length > 0}
            aria-controls="repasos-sugeridos"
            aria-activedescendant={
              sugerenciasAbiertas && coincidencias.length > 0
                ? `repaso-option-${indiceActivo}`
                : undefined
            }
            placeholder="Escribe el nombre del tema..."
            value={busqueda}
            disabled={Boolean(error)}
            onChange={(event) => {
              setBusqueda(event.target.value);
              setRepasoSeleccionado(null);
              setIndiceActivo(0);
              setSugerenciasAbiertas(true);
            }}
            onFocus={() => setSugerenciasAbiertas(true)}
            onBlur={() => setSugerenciasAbiertas(false)}
            onKeyDown={manejarTeclas}
          />
          {sugerenciasAbiertas && coincidencias.length > 0 && (
            <div className="search-suggestions" id="repasos-sugeridos" role="listbox">
              {coincidencias.map((repaso, indice) => (
                <div
                  className={`search-suggestion${indice === indiceActivo ? ' is-active' : ''}`}
                  id={`repaso-option-${indice}`}
                  key={repaso.nombre}
                  role="option"
                  aria-selected={indice === indiceActivo}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setIndiceActivo(indice)}
                  onClick={() => seleccionarRepaso(repaso)}
                >
                  {repaso.nombre}
                </div>
              ))}
            </div>
          )}
          {sugerenciasAbiertas && busqueda.trim() && coincidencias.length === 0 && (
            <p className="search-no-results" role="status">No se encontraron repasos.</p>
          )}
        </div>
      </div>

      {error && <p className="search-storage-error" role="alert">{error}</p>}

      {repasoSeleccionado && (
        <div className="search-selected" role="status">
          <p>Repaso seleccionado: <strong>{repasoSeleccionado.nombre}</strong></p>
          <a
            className="search-review-link"
            href={repasoSeleccionado.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ir al repaso de {repasoSeleccionado.nombre}
          </a>
        </div>
      )}
    </>
  );
}

export default BuscadorRepasos;
