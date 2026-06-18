"use client";

import { useMemo, useState } from "react";
import { calcSkill, SKILL_LABELS, type SkillKind } from "@/lib/skills";
import { VOCATIONS, type Vocation } from "@/lib/types";
import { formatNumber } from "@/lib/format";

const SKILLS: SkillKind[] = [
  "magic",
  "fist",
  "club",
  "sword",
  "axe",
  "distance",
  "shielding",
];

export function SkillCalculator() {
  const [skill, setSkill] = useState<SkillKind>("sword");
  const [vocation, setVocation] = useState<Vocation>("EK");
  const [currentSkill, setCurrentSkill] = useState(80);
  const [targetSkill, setTargetSkill] = useState(100);
  const [loyalty, setLoyalty] = useState(0);
  const [doubleSkill, setDoubleSkill] = useState(false);
  const [weaponPoints, setWeaponPoints] = useState(28800); // ~1 exercise weapon

  const result = useMemo(
    () =>
      calcSkill({
        skill,
        vocation,
        currentSkill,
        targetSkill,
        loyaltyBonusPercent: loyalty,
        doubleSkill,
        exerciseWeaponPointsEach: weaponPoints,
      }),
    [skill, vocation, currentSkill, targetSkill, loyalty, doubleSkill, weaponPoints],
  );

  const valid = targetSkill > currentSkill;
  const unit = result.isMagic ? "mana" : "hits";

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="card space-y-4">
        <div>
          <label className="label">Skill</label>
          <select
            className="input"
            value={skill}
            onChange={(e) => setSkill(e.target.value as SkillKind)}
          >
            {SKILLS.map((s) => (
              <option key={s} value={s}>
                {SKILL_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Vocação</label>
          <select
            className="input"
            value={vocation}
            onChange={(e) => setVocation(e.target.value as Vocation)}
          >
            {VOCATIONS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <NumField label="Skill atual" value={currentSkill} onChange={setCurrentSkill} />
        <NumField label="Skill desejado" value={targetSkill} onChange={setTargetSkill} />
        <NumField label="Loyalty bonus (%)" value={loyalty} onChange={setLoyalty} />
        <NumField
          label="Pontos por exercise weapon"
          value={weaponPoints}
          onChange={setWeaponPoints}
          step={1000}
        />
        <label className="flex items-center gap-2 text-sm text-parchment/80">
          <input
            type="checkbox"
            checked={doubleSkill}
            onChange={(e) => setDoubleSkill(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          Evento Double Skill
        </label>
      </div>

      <div className="space-y-4">
        {!valid ? (
          <div className="card text-sm text-red-300">
            O skill desejado deve ser maior que o atual.
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <Out
                label={`Pontos brutos (${unit})`}
                value={formatNumber(result.rawPointsNeeded)}
              />
              <Out
                label={`Pontos efetivos (${unit})`}
                value={formatNumber(result.effectivePointsNeeded)}
                sub="após loyalty/double"
              />
              <Out
                label="Exercise weapons"
                value={
                  result.exerciseWeaponsNeeded != null
                    ? formatNumber(result.exerciseWeaponsNeeded)
                    : "—"
                }
              />
              <Out
                label="Economia com Double Skill"
                value={
                  result.doubleSkillSaves > 0
                    ? formatNumber(result.doubleSkillSaves)
                    : "—"
                }
                tone="green"
              />
            </div>

            <div className="card text-sm text-parchment/60">
              <p>
                <strong className="text-gold-soft">Como ler:</strong> para skills
                de arma, &quot;hits&quot; ≈ acertos no alvo; para magic level, o
                valor é em <strong>mana gasta</strong>. As constantes seguem a
                fórmula padrão da comunidade (TibiaWiki) e são{" "}
                <em>estimativas</em> — ajuste &quot;pontos por exercise
                weapon&quot; conforme suas rates.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function NumField({
  label,
  value,
  onChange,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  step?: number;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        className="input"
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function Out({
  label,
  value,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "green";
}) {
  return (
    <div className={`card ${tone === "green" ? "border-emerald-500/40" : ""}`}>
      <div className="text-xs uppercase tracking-wide text-parchment/50">
        {label}
      </div>
      <div className="mt-1 text-xl font-bold text-gold-soft">{value}</div>
      {sub && <div className="text-xs text-parchment/40">{sub}</div>}
    </div>
  );
}
