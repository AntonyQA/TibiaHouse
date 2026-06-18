import { SkillCalculator } from "@/components/SkillCalculator";

export const metadata = { title: "Calculadora de Skills — TibiaHouse" };

export default function SkillCalculatorPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Calculadora de Skills</h1>
      <p className="mb-5 text-sm text-parchment/60">
        Magic level e skills de arma/shielding. Estime pontos necessários,
        exercise weapons e o efeito de loyalty e double skill.
      </p>
      <SkillCalculator />
    </div>
  );
}
