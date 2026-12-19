"use client";

import { LuReply } from "react-icons/lu";

import { ComentarioForm } from "@/components/news/comentario-form";
import { COMENTARIO_NIVELES_MAX } from "@/consts/news/const-limits";
import { formatFechaNoticia } from "@/helpers/news/helper-fecha-noticia";
import type { ComentarioNodo } from "@/interfaces/news/interface-comentario";

interface ComentarioHiloProps {
  idNoticia: number;
  nodos: ComentarioNodo[];
  nivel: number;
  replyTo: number | null;
  onStartReply: (idComentario: number) => void;
  onCancelReply: () => void;
}

const INDENT_CLASS = ["", "", "ml-5 sm:ml-8", "ml-5 sm:ml-10"];

const AVATAR_COLORS = [
  "bg-zinc-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-stone-500",
  "bg-slate-500",
  "bg-orange-500",
  "bg-neutral-500",
  "bg-red-500",
  "bg-amber-500",
  "bg-blue-500",
];

function getAvatarColor(idComentario: number): string {
  return AVATAR_COLORS[idComentario % AVATAR_COLORS.length];
}

export function ComentarioHilo({
  idNoticia,
  nodos,
  nivel,
  replyTo,
  onStartReply,
  onCancelReply,
}: ComentarioHiloProps) {
  return (
    <ul className="space-y-5">
      {nodos.map((nodo) => {
        const puedeResponder = nivel < COMENTARIO_NIVELES_MAX && nodo.puede_responder;
        const respondiendo = replyTo === nodo.id_comentario;
        const inicial = nodo.usuario.trim().charAt(0).toUpperCase() || "?";

        return (
          <li key={nodo.id_comentario} className={INDENT_CLASS[nivel] ?? INDENT_CLASS[3]}>
            <div>
              <div className="flex items-start gap-2.5 sm:gap-3">
                <div
                  aria-hidden="true"
                  className={`flex size-10 flex-none shrink-0 items-center justify-center rounded-md font-lato text-sm font-bold text-white ${getAvatarColor(nodo.id_comentario)}`}
                >
                  {inicial}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-0.5 font-lato">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-bold text-slate-ink sm:text-base">
                      {nodo.usuario}
                    </span>
                    <span className="text-xs font-normal text-slate-ink/45">
                      {formatFechaNoticia(nodo.fecha)}
                    </span>
                  </div>

                  <p className="whitespace-pre-line break-words text-sm font-normal leading-relaxed text-slate-ink/75 sm:text-base">
                    {nodo.comentario}
                  </p>

                  {puedeResponder && !respondiendo ? (
                    <div className="mt-1 flex items-center">
                      <button
                        type="button"
                        onClick={() => onStartReply(nodo.id_comentario)}
                        className="flex cursor-pointer items-center gap-1.5 font-lato text-xs font-normal text-slate-ink/55 transition-colors hover:text-[#f51e45] sm:text-sm"
                      >
                        <LuReply className="size-3.5" aria-hidden="true" />
                        Responder
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              {respondiendo ? (
                <div className="mt-4 rounded-md border border-slate-ink/10 bg-offwhite p-4 sm:p-5">
                  <ComentarioForm
                    idNoticia={idNoticia}
                    parentId={nodo.id_comentario}
                    onDone={onCancelReply}
                  />
                </div>
              ) : null}
            </div>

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
        );
      })}
    </ul>
  );
}
