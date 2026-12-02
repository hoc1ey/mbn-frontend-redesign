"use client";

import { useCallback, useMemo, useState } from "react";

import { countComentarios } from "@/helpers/news/helper-comentario-arbol";
import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";

/** Estado local del hilo de comentarios: contador y respuesta activa. */
export function useComentarios(nodos: ComentarioNodo[]) {
  const [replyTo, setReplyTo] = useState<number | null>(null);

  const totalComentarios = useMemo(() => countComentarios(nodos), [nodos]);

  const startReply = useCallback((idComentario: number) => {
    setReplyTo(idComentario);
  }, []);

  const cancelReply = useCallback(() => {
    setReplyTo(null);
  }, []);

  return { replyTo, startReply, cancelReply, totalComentarios };
}
