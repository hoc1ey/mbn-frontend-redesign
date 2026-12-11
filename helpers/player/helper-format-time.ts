export function getFormattedTime(time: number): string {
  if (!Number.isFinite(time) || time < 0) return "0:00";

  const totalSeconds = Math.floor(time);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
