import type { RiskLevel, Vocation } from "@/lib/types";
import { VOCATION_LABELS } from "@/lib/types";

const VOCATION_STYLE: Record<Vocation, { icon: string; cls: string }> = {
  EK: { icon: "🛡️", cls: "border-red-500/40 text-red-300 bg-red-500/10" },
  RP: { icon: "🏹", cls: "border-amber-500/40 text-amber-200 bg-amber-500/10" },
  MS: { icon: "🔥", cls: "border-sky-500/40 text-sky-300 bg-sky-500/10" },
  ED: { icon: "🌿", cls: "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" },
  Monk: { icon: "👊", cls: "border-violet-500/40 text-violet-300 bg-violet-500/10" },
};

export function VocationBadge({
  vocation,
  full = false,
}: {
  vocation: Vocation;
  full?: boolean;
}) {
  const s = VOCATION_STYLE[vocation];
  return (
    <span className={`badge ${s.cls}`} title={VOCATION_LABELS[vocation]}>
      {s.icon} {full ? VOCATION_LABELS[vocation] : vocation}
    </span>
  );
}

const RISK_STYLE: Record<RiskLevel, string> = {
  baixo: "border-emerald-500/40 text-emerald-300 bg-emerald-500/10",
  médio: "border-amber-500/40 text-amber-200 bg-amber-500/10",
  alto: "border-orange-500/40 text-orange-300 bg-orange-500/10",
  extremo: "border-red-500/50 text-red-300 bg-red-500/10",
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <span className={`badge ${RISK_STYLE[risk]}`}>Risco {risk}</span>;
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "gold" | "green" | "red";
}) {
  const cls =
    tone === "gold"
      ? "border-gold/40 text-gold-soft bg-gold/10"
      : tone === "green"
        ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10"
        : tone === "red"
          ? "border-red-500/40 text-red-300 bg-red-500/10"
          : "border-parchment/20 text-parchment/80 bg-ink-600/50";
  return <span className={`badge ${cls}`}>{children}</span>;
}
