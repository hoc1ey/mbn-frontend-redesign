"use client";

import { formatFechaNoticia } from "@/helpers/news/helper-fecha-noticia";
import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";
import { COMENTARIO_NIVELES_MAX } from "@/consts/news/const-limits";
import { ComentarioForm } from "@/components/news/comentario-form";

interface ComentarioHiloProps {
  idNoticia: number;
  nodos: ComentarioNodo[];
  nivel: number;
  replyTo: number | null;
  onStartReply: (idComentario: number) => void;
  onCancelReply: () => void;
}

const INDENT_CLASS = ["", "", "ml-5 sm:ml-8", "ml-5 sm:ml-10"];

export function ComentarioHilo({
  idNoticia,
  nodos,
  nivel,
  replyTo,
  onStartReply,
  onCancelReply,
}: ComentarioHiloProps) {
  return (
    <ul className="space-y-4">
      {nodos.map((nodo) => (
        <li key={nodo.id_comentario} className={INDENT_CLASS[nivel] ?? INDENT_CLASS[3]}>
          <article className="rounded-xl border border-slate-ink/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-ink/5 pb-3">
              <span className="font-lato text-sm font-bold uppercase tracking-wide text-slate-ink">
                {nodo.usuario}
              </span>
              <span className="text-[11px] font-semibold text-slate-ink/45">
                {formatFechaNoticia(nodo.fecha)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-ink/80">{nodo.comentario}</p>

            {nivel < COMENTARIO_NIVELES_MAX && nodo.puede_responder ? (
              replyTo === nodo.id_comentario ? null : (
                <button
                  type="button"
                  onClick={() => onStartReply(nodo.id_comentario)}
                  className="eyebrow mt-4 cursor-pointer text-[10px] text-wine transition-colors hover:text-[#f51e45]"
                >
                  Responder
                </button>
              )
            ) : null}

            {replyTo === nodo.id_comentario ? (
              <div className="mt-4 rounded-lg border border-slate-ink/10 bg-offwhite p-4">
                <ComentarioForm
                  idNoticia={idNoticia}
                  parentId={nodo.id_comentario}
                  onDone={onCancelReply}
                />
              </div>
            ) : null}
          </article>

          {nodo.respuestas.length > 0 ? (
            <div className="mt-4">
              <ComentarioHilo
                idNoticia={idNoticia}
                nodos={nodo.respuestas}
                nivel={nivel + 1}
                replyTo={replyTo}
                onStartReply={onStartReply}
                onCancelReply={onCancelReply}
              />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
