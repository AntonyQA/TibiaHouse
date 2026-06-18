import Link from "next/link";
import type { Hunt } from "@/lib/types";
import { formatGold } from "@/lib/format";
import { RiskBadge, VocationBadge, Pill } from "./badges";

export function HuntCard({ hunt }: { hunt: Hunt }) {
  return (
    <Link href={`/hunts/${hunt.slug}`} className="card card-hover block">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base text-parchment">{hunt.name}</h3>
          <p className="text-xs text-parchment/50">
            {hunt.city} · {hunt.area}
          </p>
        </div>
        <RiskBadge risk={hunt.risk} />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {hunt.recommendedVocations.map((v) => (
          <VocationBadge key={v} vocation={v} />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        <Stat label="EXP/h (bônus)" value={formatGold(hunt.expBonusPerHour)} />
        <Stat label="Profit/h" value={formatGold(hunt.profitPerHour)} />
        <Stat label="Level" value={`${hunt.levelMin}+`} />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Pill tone="gold">Rec. {hunt.levelRecommendedStart}-{hunt.levelRecommendedEnd}</Pill>
        {hunt.group.includes("solo") && <Pill>Solo</Pill>}
        {hunt.group.some((g) => g !== "solo") && <Pill>Team</Pill>}
      </div>
    </Link>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-ink-800/60 px-2 py-1.5">
      <div className="text-[10px] uppercase tracking-wide text-parchment/40">
        {label}
      </div>
      <div className="font-semibold text-gold-soft">{value}</div>
    </div>
  );
}
