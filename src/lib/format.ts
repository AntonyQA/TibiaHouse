// Formatting helpers shared across UI.

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("pt-BR").format(Math.round(n));
}

export function formatGold(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}${(abs / 1_000_000).toFixed(2)}kk`;
  if (abs >= 1_000) return `${sign}${(abs / 1_000).toFixed(1)}k`;
  return `${sign}${Math.round(abs)}`;
}

export function formatHours(h: number): string {
  if (!isFinite(h)) return "∞";
  if (h < 1) return `${Math.round(h * 60)} min`;
  if (h < 24) return `${h.toFixed(1)} h`;
  const days = Math.floor(h / 24);
  const rem = Math.round(h % 24);
  return `${days}d ${rem}h`;
}

export function formatDays(d: number): string {
  if (!isFinite(d)) return "∞";
  return d < 1 ? `${(d * 24).toFixed(1)} h` : `${d.toFixed(1)} dias`;
}

export function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}
