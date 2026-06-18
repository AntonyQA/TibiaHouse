"use client";

import { useMemo, useState } from "react";
import { calcExp } from "@/lib/exp";
import { formatNumber, formatHours, formatDays } from "@/lib/format";

export function ExpCalculator() {
  const [currentLevel, setCurrentLevel] = useState(200);
  const [targetLevel, setTargetLevel] = useState(250);
  const [rawExpPerHour, setRawExpPerHour] = useState(2_000_000);
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [stamina, setStamina] = useState(true);
  const [xpBoost, setXpBoost] = useState(true);
  const [doubleXp, setDoubleXp] = useState(false);
  const [prey, setPrey] = useState(0);

  const result = useMemo(
    () =>
      calcExp({
        currentLevel,
        targetLevel,
        rawExpPerHour,
        hoursPerDay,
        staminaBonus: stamina ? 50 : 0,
        xpBoost: xpBoost ? 50 : 0,
        doubleXpEvent: doubleXp,
        preyBonus: prey,
      }),
    [currentLevel, targetLevel, rawExpPerHour, hoursPerDay, stamina, xpBoost, doubleXp, prey],
  );

  const valid = targetLevel > currentLevel;

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="card space-y-4">
        <NumField label="Level atual" value={currentLevel} onChange={setCurrentLevel} />
        <NumField label="Level desejado" value={targetLevel} onChange={setTargetLevel} />
        <NumField
          label="EXP/h raw"
          value={rawExpPerHour}
          onChange={setRawExpPerHour}
          step={50000}
        />
        <NumField label="Horas por dia" value={hoursPerDay} onChange={setHoursPerDay} />
        <div>
          <span className="label">Bônus</span>
          <div className="space-y-2">
            <Check label="Stamina verde (+50%)" checked={stamina} onChange={setStamina} />
            <Check label="XP Boost da store (+50%)" checked={xpBoost} onChange={setXpBoost} />
            <Check label="Evento Double XP (+100%)" checked={doubleXp} onChange={setDoubleXp} />
          </div>
        </div>
        <NumField label="Prey bonus (%)" value={prey} onChange={setPrey} />
      </div>

      <div className="space-y-4">
        {!valid ? (
          <div className="card text-sm text-red-300">
            O level desejado deve ser maior que o atual.
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Out label="EXP faltante" value={formatNumber(result.expRemaining)} />
              <Out
                label="EXP/h efetivo"
                value={formatNumber(result.effectiveExpPerHour)}
                sub={`+${result.totalBonusPercent.toFixed(0)}% bônus`}
              />
              <Out label="Horas necessárias" value={formatHours(result.hoursNeeded)} />
              <Out label="Dias necessários" value={formatDays(result.daysNeeded)} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Out
                label="Com Double XP (+100%)"
                value={formatHours(result.hoursWithDoubleXp)}
                tone="green"
              />
              <Out
                label="Com XP Boost (+50%)"
                value={formatHours(result.hoursWithXpBoost)}
                tone="green"
              />
            </div>

            <div>
              <h3 className="section-title text-base">Tabela level por level</h3>
              <div className="card max-h-80 overflow-y-auto p-0">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-ink-700">
                    <tr className="border-b border-gold/20 text-left text-xs uppercase text-parchment/50">
                      <th className="px-3 py-2">Level</th>
                      <th className="px-3 py-2 text-right">EXP do level</th>
                      <th className="px-3 py-2 text-right">Acumulado</th>
                      <th className="px-3 py-2 text-right">Tempo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.perLevelTable.map((row) => (
                      <tr key={row.level} className="border-b border-gold/10">
                        <td className="px-3 py-2 text-gold-soft">{row.level}</td>
                        <td className="px-3 py-2 text-right">
                          {formatNumber(row.expForThisLevel)}
                        </td>
                        <td className="px-3 py-2 text-right text-parchment/70">
                          {formatNumber(row.cumulativeExp)}
                        </td>
                        <td className="px-3 py-2 text-right">
                          {formatHours(row.hoursAtThisLevel)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (b: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-parchment/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-gold"
      />
      {label}
    </label>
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
