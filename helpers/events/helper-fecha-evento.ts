const MONTHS: Record<string, number> = {
  ene: 0,
  feb: 1,
  mar: 2,
  abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dic: 11,
};

/**
 * Converts mock date strings ("14 Nov 2026", "15 de Noviembre, 2026") to an
 * ISO 8601 string for structured data. Accepts abbreviated and full Spanish
 * month names. Returns null when the string cannot be parsed.
 */
export function parseEventDateToIso(raw: string): string | null {
  const normalized = raw
    .toLowerCase()
    .replace(/,/g, " ")
    .replace(/\bde\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  let day: number | null = null;
  let month: number | null = null;
  let year: number | null = null;

  for (const token of normalized.split(" ")) {
    if (/^\d{1,2}$/.test(token) && day === null) {
      day = Number(token);
    } else if (/^\d{4}$/.test(token)) {
      year = Number(token);
    } else if (month === null && MONTHS[token.slice(0, 3)] !== undefined) {
      month = MONTHS[token.slice(0, 3)];
    }
  }

  if (day === null || month === null || year === null) return null;
  if (day < 1 || day > 31) return null;

  return new Date(Date.UTC(year, month, day)).toISOString();
}
