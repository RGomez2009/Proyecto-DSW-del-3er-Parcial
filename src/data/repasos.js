export const REPASOS_INICIALES = [
  { id: 'derivadas', nombre: 'Derivadas', url: 'https://es.khanacademy.org/math/differential-calculus/dc-diff-intro' },
  { id: 'integrales', nombre: 'Integrales', url: 'https://es.khanacademy.org/math/integral-calculus/ic-integration' },
  { id: 'quimica', nombre: 'Química', url: 'https://es.khanacademy.org/science/chemistry' },
];

const STORAGE_KEY = 'cedifunde.repasos-disponibles';

export function obtenerRepasos() {
  const guardados = localStorage.getItem(STORAGE_KEY);
  if (guardados === null) {
    return REPASOS_INICIALES;
  }

  let idsGuardados;
  try {
    idsGuardados = JSON.parse(guardados);
  } catch {
    throw new Error('Los repasos guardados tienen un formato inválido.');
  }

  const idsValidos = new Set(REPASOS_INICIALES.map((repaso) => repaso.id));
  if (!Array.isArray(idsGuardados) || idsGuardados.some((id) => !idsValidos.has(id))) {
    throw new Error('La lista de repasos guardada no es válida.');
  }

  return REPASOS_INICIALES.filter((repaso) => idsGuardados.includes(repaso.id));
}

export function guardarRepasos(repasos) {
  const ids = repasos.map((repaso) => repaso.id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}
