"use client";

import { ComentarioForm } from "@/components/news/comentario-form";
import { ComentarioHilo } from "@/components/news/comentario-hilo";
import { useComentarios } from "@/hooks/news/hook-use-comentarios";
import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";

interface NoticiaComentariosProps {
  idNoticia: number;
  nodos: ComentarioNodo[];
}

export function NoticiaComentarios({ idNoticia, nodos }: NoticiaComentariosProps) {
  const { replyTo, startReply, cancelReply, totalComentarios } = useComentarios(nodos);

  return (
    <section className="mt-16 border-t border-slate-ink/15 pt-12" id="comentarios">
      <div className="text-center">
        <h2 className="display-xl font-lato text-2xl font-bold uppercase tracking-wider text-wine md:text-3xl">
          Comentarios ({totalComentarios})
        </h2>
        <p className="mt-2 font-lato text-sm font-bold uppercase tracking-wide text-slate-ink">
          Deja una respuesta
        </p>
        <p className="mt-1 text-xs text-slate-ink/55">
          Tu dirección de correo electrónico no será publicada. Los campos obligatorios están
          marcados con *
        </p>
      </div>

      <div className="mt-8">
        <ComentarioForm idNoticia={idNoticia} />
      </div>

      {nodos.length > 0 ? (
        <div className="mt-12 border border-slate-ink/10 bg-white p-4 shadow-sm sm:p-6">
          <ComentarioHilo
            idNoticia={idNoticia}
            nodos={nodos}
            nivel={1}
            replyTo={replyTo}
            onStartReply={startReply}
            onCancelReply={cancelReply}
          />
        </div>
      ) : (
        <p className="mt-12 text-center font-lato text-sm font-semibold uppercase tracking-widest text-slate-ink/50">
          Aún no hay comentarios publicados para esta nota.
        </p>
      )}
    </section>
  );
}
