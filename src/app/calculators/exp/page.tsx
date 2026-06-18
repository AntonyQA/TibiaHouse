import { ExpCalculator } from "@/components/ExpCalculator";

export const metadata = { title: "Calculadora de EXP — TibiaHouse" };

export default function ExpCalculatorPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Calculadora de EXP</h1>
      <p className="mb-5 text-sm text-parchment/60">
        Fórmula oficial de experiência do Tibia. Estime quanto falta, em horas e
        dias, com bônus de stamina, XP boost, double XP e prey.
      </p>
      <ExpCalculator />
    </div>
  );
}
