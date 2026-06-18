import { HuntsExplorer } from "@/components/HuntsExplorer";
import { HUNTS } from "@/data/hunts";

export const metadata = { title: "Hunts — TibiaHouse" };

export default function HuntsPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Biblioteca de Hunts</h1>
      <p className="mb-5 text-sm text-parchment/60">
        {HUNTS.length} hunts catalogadas com EXP, profit, risco e vocação
        recomendada. Filtre pelo seu level e objetivo.
      </p>
      <HuntsExplorer hunts={HUNTS} />
    </div>
  );
}
