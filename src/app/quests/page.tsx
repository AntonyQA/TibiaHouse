import { QuestsExplorer } from "@/components/QuestsExplorer";
import { QUESTS } from "@/data/quests";

export const metadata = { title: "Quests — TibiaHouse" };

export default function QuestsPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Biblioteca de Quests</h1>
      <p className="mb-5 text-sm text-parchment/60">
        Quests de acesso, área e bosses — priorize as essenciais para desbloquear
        as melhores hunts.
      </p>
      <QuestsExplorer quests={QUESTS} />
    </div>
  );
}
