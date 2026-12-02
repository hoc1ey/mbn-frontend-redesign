import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";

/**
 * Hilos de comentarios aprobados por artículo (fase de mocks).
 * Estructura idéntica a la del endpoint `GET /api/noticias/detalle/:identificador`:
 * hasta 3 niveles (comentario → respuesta → sub-respuesta).
 */
export const NEWS_COMMENTS: Record<string, ComentarioNodo[]> = {
  "line-up-marea-alta-2026": [
    {
      id_comentario: 10,
      usuario: "Mateo Carrión",
      comentario:
        "Gran cobertura. La escena nacional necesitaba un line-up con este nivel de producción y respeto a los artistas locales.",
      fecha: "2026-08-19",
      tipo_nodo: "comentario",
      puede_responder: true,
      respuestas: [
        {
          id_comentario: 11,
          usuario: "Andrea Troya",
          comentario:
            "Gracias por leer..confirmado: la curaduría tomó exactamente seis meses y hubo tres cancelaciones antes del headliner final.",
          fecha: "2026-08-19",
          tipo_nodo: "respuesta",
          puede_responder: true,
          respuestas: [
            {
              id_comentario: 12,
              usuario: "Mateo Carrión",
              comentario:
                "Se agradece la aclaración. Esperamos la nota de la próxima edición con las cifras de taquilla.",
              fecha: "2026-08-20",
              tipo_nodo: "respuesta",
              puede_responder: false,
              respuestas: [],
            },
          ],
        },
      ],
    },
  ],
  "regreso-del-vinilo-escena-local": [
    {
      id_comentario: 20,
      usuario: "Juan Pablo Andrade",
      comentario:
        "Interesante el dato de las tres prensas independientes. ¿Alguien sabe dónde conseguir los vinilos en Quito?",
      fecha: "2026-08-03",
      tipo_nodo: "comentario",
      puede_responder: true,
      respuestas: [
        {
          id_comentario: 21,
          usuario: "Martín Rivas",
          comentario:
            "Dos de los sellos ya tienen distribución en tiendas del centro histórico; publicación los detalles esta semana.",
          fecha: "2026-08-04",
          tipo_nodo: "respuesta",
          puede_responder: true,
          respuestas: [
            {
              id_comentario: 22,
              usuario: "Juan Pablo Andrade",
              comentario: "Perfecto, estaré pendiente. Buen reportaje.",
              fecha: "2026-08-04",
              tipo_nodo: "respuesta",
              puede_responder: false,
              respuestas: [],
            },
          ],
        },
      ],
    },
  ],
};
