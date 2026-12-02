import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";

/** Profundidad de un comentario: 1 = comentario raíz, 2 = respuesta, 3 = sub-respuesta. */
export type ComentarioNivel = 1 | 2 | 3;

interface ComentarioBuscado {
  nodo: ComentarioNodo;
  nivel: ComentarioNivel;
}

function buscar(nodos: ComentarioNodo[], id: number, nivel: number): ComentarioBuscado | null {
  for (const nodo of nodos) {
    if (nodo.id_comentario === id) {
      return { nodo, nivel: nivel as ComentarioNivel };
    }
    const dentro = buscar(nodo.respuestas, id, nivel + 1);
    if (dentro) return dentro;
  }
  return null;
}

export function findComentarioNivel(
  nodos: ComentarioNodo[],
  idComentario: number,
): ComentarioBuscado | null {
  return buscar(nodos, idComentario, 1);
}

/** Total de comentarios del hilo incluidas las respuestas anidadas. */
export function countComentarios(nodos: ComentarioNodo[]): number {
  return nodos.reduce(
    (total, nodo) => total + 1 + countComentarios(nodo.respuestas),
    0,
  );
}

/** Recorre el árbol completo y devuelve cada nodo junto a su nivel. */
export function flattenComentarios(
  nodos: ComentarioNodo[],
): { nodo: ComentarioNodo; nivel: ComentarioNivel }[] {
  const resultado: { nodo: ComentarioNodo; nivel: ComentarioNivel }[] = [];
  const recorrer = (lista: ComentarioNodo[], nivel: number) => {
    for (const nodo of lista) {
      resultado.push({ nodo, nivel: nivel as ComentarioNivel });
      recorrer(nodo.respuestas, nivel + 1);
    }
  };
  recorrer(nodos, 1);
  return resultado;
}
