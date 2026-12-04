import { useState } from 'react';
import { guardarRepasos, obtenerRepasos } from '../data/repasos.js';

export function useRepasos() {
  const [estado, setEstado] = useState(() => {
    try {
      return { repasos: obtenerRepasos(), error: '' };
    } catch (errorCarga) {
      console.error('No se pudieron cargar los repasos:', errorCarga);
      return {
        repasos: [],
        error: 'No se pudieron cargar los repasos. Intenta actualizar la página.',
      };
    }
  });

  function eliminarRepaso(id) {
    const repasosActualizados = estado.repasos.filter((repaso) => repaso.id !== id);
    if (repasosActualizados.length === estado.repasos.length) {
      return;
    }

    try {
      guardarRepasos(repasosActualizados);
      setEstado({ repasos: repasosActualizados, error: '' });
    } catch (errorGuardado) {
      console.error('No se pudo guardar la lista de repasos:', errorGuardado);
      setEstado((actual) => ({
        ...actual,
        error: 'No se pudo eliminar el repaso. Comprueba el almacenamiento del navegador e inténtalo de nuevo.',
      }));
    }
  }

  return { ...estado, eliminarRepaso };
}
