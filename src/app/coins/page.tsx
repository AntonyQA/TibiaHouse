import { coinHistory, latestCoinSnapshot } from "@/data/coins";
import { formatGold, formatNumber, formatDate } from "@/lib/format";
import { Pill } from "@/components/badges";

export const metadata = { title: "Tibia Coins (Descubra) — TibiaHouse" };

export default function CoinsPage() {
  const history = coinHistory("Descubra");
  const latest = latestCoinSnapshot("Descubra");
  const previous = history.length >= 2 ? history[history.length - 2] : null;

  const change =
    latest && previous
      ? ((latest.goldPer50 - previous.goldPer50) / previous.goldPer50) * 100
      : 0;

  const goldPerTc = latest ? Math.round(latest.goldPer25 / 25) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl text-gold-soft">Tibia Coins — Descubra</h1>
        <p className="text-sm text-parchment/60">
          Preços em gold por bundle de TC. Sem API oficial de market: estes são
          snapshots manuais — atualize via painel admin (Fase 2).
        </p>
      </div>

      {latest && (
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Card title="25 TC" value={formatGold(latest.goldPer25)} />
          <Card title="50 TC" value={formatGold(latest.goldPer50)} highlight />
          <Card title="100 TC" value={formatGold(latest.goldPer100)} />
          <Card title="250 TC" value={formatGold(latest.goldPer250)} />
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-3">
        <InfoCard title="Gold por 1 TC" value={formatNumber(goldPerTc)} />
        <InfoCard
          title="Variação (último snapshot)"
          value={`${change >= 0 ? "+" : ""}${change.toFixed(1)}%`}
          tone={change > 0 ? "green" : change < 0 ? "red" : "neutral"}
        />
        <InfoCard
          title="Dica de venda"
          value={change > 0 ? "Preço subindo 📈" : "Aguardar 🤚"}
        />
      </section>

      <section>
        <h2 className="section-title">📊 Histórico</h2>
        <div className="card overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gold/20 text-left text-xs uppercase tracking-wide text-parchment/50">
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3 text-right">25 TC</th>
                <th className="px-4 py-3 text-right">50 TC</th>
                <th className="px-4 py-3 text-right">100 TC</th>
                <th className="px-4 py-3 text-right">250 TC</th>
                <th className="px-4 py-3 text-right">gp/TC</th>
              </tr>
            </thead>
            <tbody>
              {[...history].reverse().map((s) => (
                <tr key={s.date} className="border-b border-gold/10">
                  <td className="px-4 py-3">{formatDate(s.date).split(" ")[0]}</td>
                  <td className="px-4 py-3 text-right">{formatGold(s.goldPer25)}</td>
                  <td className="px-4 py-3 text-right">{formatGold(s.goldPer50)}</td>
                  <td className="px-4 py-3 text-right">{formatGold(s.goldPer100)}</td>
                  <td className="px-4 py-3 text-right">{formatGold(s.goldPer250)}</td>
                  <td className="px-4 py-3 text-right text-gold-soft">
                    {formatNumber(Math.round(s.goldPer25 / 25))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-parchment/40">
          Fonte: {latest?.source ?? "—"}.
        </p>
      </section>
    </div>
  );
}

function Card({
  title,
  value,
  highlight,
}: {
  title: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`card text-center ${highlight ? "border-gold/60" : ""}`}>
      <div className="text-xs uppercase tracking-wide text-parchment/50">
        {title}
      </div>
      <div className="mt-1 text-xl font-bold text-gold-soft">{value}</div>
    </div>
  );
}

function InfoCard({
  title,
  value,
  tone = "neutral",
}: {
  title: string;
  value: string;
  tone?: "neutral" | "green" | "red";
}) {
  return (
    <div className="card">
      <div className="text-xs uppercase tracking-wide text-parchment/50">
        {title}
      </div>
      <div className="mt-1">
        <Pill tone={tone === "neutral" ? "gold" : tone}>{value}</Pill>
      </div>
    </div>
  );
}
