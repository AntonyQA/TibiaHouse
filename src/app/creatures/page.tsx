import { CreaturesExplorer } from "@/components/CreaturesExplorer";
import { CREATURES } from "@/data/creatures";

export const metadata = { title: "Criaturas — TibiaHouse" };

export default function CreaturesPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Bestiário & Criaturas</h1>
      <p className="mb-5 text-sm text-parchment/60">
        Ordene por facilidade de charm (ease score = charm points / tempo
        estimado) para escolher onde farmar charm points mais rápido.
      </p>
      <CreaturesExplorer creatures={CREATURES} />
    </div>
  );
}
