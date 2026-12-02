"use client";

import { useRef } from "react";

interface FileUploadCampoProps {
  id: string;
  label: string;
  accept: string;
  helpText: string;
  selectedFile: File | null;
  error: string | null;
  onSelect: (file: File | null) => void;
}

export function FileUploadCampo({
  id,
  label,
  accept,
  helpText,
  selectedFile,
  error,
  onSelect,
}: FileUploadCampoProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-ink/75">
        {label} <span className="text-[#f51e45]">*</span>
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-slate-ink/15 bg-white p-2">
        <input
          ref={inputRef}
          id={id}
          name={id}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            onSelect(file ? file : null);
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer rounded-lg bg-[#f51e45] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#d91236]"
        >
          Seleccionar archivo
        </button>
        <span className="truncate text-xs text-slate-ink/55">
          {selectedFile ? selectedFile.name : "Ningún archivo seleccionado"}
        </span>
      </div>
      {error ? (
        <p className="mt-1 text-[11px] text-[#f51e45]">{error}</p>
      ) : (
        <p className="mt-1 text-[11px] text-slate-ink/45">{helpText}</p>
      )}
    </div>
  );
}
