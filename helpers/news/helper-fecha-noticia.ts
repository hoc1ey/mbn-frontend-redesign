const MESES_ABREVIADOS = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

/**
 * Formatea una fecha ISO (`YYYY-MM-DD`) al estilo editorial del prototipo:
 * `18 Ago 2026`. Devuelve el string original si la fecha es inválida.
 */
export function formatFechaNoticia(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.getDate()} ${MESES_ABREVIADOS[date.getMonth()]} ${date.getFullYear()}`;
}
