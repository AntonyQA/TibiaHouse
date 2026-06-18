import Link from "next/link";
import { CREATURES } from "@/data/creatures";
import { rankForCharm } from "@/lib/charm";
import { formatNumber } from "@/lib/format";
import { Pill } from "@/components/badges";

export const metadata = { title: "Charm Ranking — TibiaHouse" };

export default function CharmsPage() {
  const ranked = rankForCharm(CREATURES);

  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Ranking de Charm Points</h1>
      <p className="mb-5 max-w-2xl text-sm text-parchment/60">
        Ordenado pelo <strong>ease score</strong> (charm points por tempo
        estimado de kill, ajustado por densidade de spawn, HP e level). Quanto
        maior, mais rápido você acumula charm points.
      </p>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gold/20 text-left text-xs uppercase tracking-wide text-parchment/50">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Criatura</th>
              <th className="px-4 py-3 text-right">Charm</th>
              <th className="px-4 py-3 text-right">Charm/h (est.)</th>
              <th className="px-4 py-3 text-right">Ease score</th>
              <th className="hidden px-4 py-3 sm:table-cell">Local</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((item, idx) => (
              <tr
                key={item.creature.slug}
                className="border-b border-gold/10 hover:bg-ink-600/40"
              >
                <td className="px-4 py-3 text-parchment/40">{idx + 1}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/creatures/${item.creature.slug}`}
                    className="text-gold-soft hover:underline"
                  >
                    {item.creature.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-right">
                  {item.creature.charmPoints}
                </td>
                <td className="px-4 py-3 text-right text-parchment/80">
                  {formatNumber(item.charmPointsPerHour)}
                </td>
                <td className="px-4 py-3 text-right">
                  <Pill tone="green">{item.easeScore}</Pill>
                </td>
                <td className="hidden px-4 py-3 text-parchment/50 sm:table-cell">
                  {item.creature.locations[0]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-parchment/40">
        Os tempos de kill são estimativas e variam por vocação, level e gear.
      </p>
    </div>
  );
}
