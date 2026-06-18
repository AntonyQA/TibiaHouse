import Link from "next/link";
import { VOCATION_GUIDES } from "@/data/vocations";
import { VOCATION_LABELS } from "@/lib/types";
import { VocationBadge, Pill } from "@/components/badges";

export const metadata = { title: "Meta de Vocações — TibiaHouse" };

export default function VocationsPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Meta de Vocações</h1>
      <p className="mb-5 max-w-2xl text-sm text-parchment/60">
        Identidade pós-rebalance, builds por faixa de level, Wheel of Destiny por
        objetivo, rotação de magias, hotkeys e erros comuns. Guias versionados
        (patch / data de revisão / confiança) para sinalizar conteúdo desatualizado.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VOCATION_GUIDES.map((g) => (
          <Link
            key={g.vocation}
            href={`/vocations/${g.vocation.toLowerCase()}`}
            className="card card-hover"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base text-parchment">
                {VOCATION_LABELS[g.vocation]}
              </h3>
              <VocationBadge vocation={g.vocation} />
            </div>
            <p className="mt-2 text-sm text-parchment/60">{g.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill tone="gold">{g.patchVersion.split("(")[0].trim()}</Pill>
              <Pill
                tone={g.confidenceScore >= 0.6 ? "green" : "neutral"}
              >
                confiança {(g.confidenceScore * 100).toFixed(0)}%
              </Pill>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
