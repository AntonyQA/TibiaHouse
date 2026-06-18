"use client";

import { useMemo, useState } from "react";
import type { Hunt, Vocation, RiskLevel } from "@/lib/types";
import { VOCATIONS } from "@/lib/types";
import { HuntCard } from "./HuntCard";

type SortKey = "exp" | "profit" | "level";
const RISKS: RiskLevel[] = ["baixo", "médio", "alto", "extremo"];

export function HuntsExplorer({ hunts }: { hunts: Hunt[] }) {
  const [query, setQuery] = useState("");
  const [vocation, setVocation] = useState<Vocation | "">("");
  const [risk, setRisk] = useState<RiskLevel | "">("");
  const [maxLevel, setMaxLevel] = useState<string>("");
  const [sort, setSort] = useState<SortKey>("exp");

  const filtered = useMemo(() => {
    const lvl = maxLevel ? parseInt(maxLevel, 10) : null;
    return hunts
      .filter((h) => {
        if (query && !`${h.name} ${h.city} ${h.area}`.toLowerCase().includes(query.toLowerCase()))
          return false;
        if (vocation && !h.recommendedVocations.includes(vocation)) return false;
        if (risk && h.risk !== risk) return false;
        if (lvl != null && h.levelMin > lvl) return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === "exp") return b.expBonusPerHour - a.expBonusPerHour;
        if (sort === "profit") return b.profitPerHour - a.profitPerHour;
        return a.levelMin - b.levelMin;
      });
  }, [hunts, query, vocation, risk, maxLevel, sort]);

  return (
    <div>
      <div className="card mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label className="label">Buscar</label>
          <input
            className="input"
            placeholder="Nome, cidade ou área"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Vocação</label>
          <select
            className="input"
            value={vocation}
            onChange={(e) => setVocation(e.target.value as Vocation | "")}
          >
            <option value="">Todas</option>
            {VOCATIONS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Risco</label>
          <select
            className="input"
            value={risk}
            onChange={(e) => setRisk(e.target.value as RiskLevel | "")}
          >
            <option value="">Todos</option>
            {RISKS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Seu level (≤ mín.)</label>
          <input
            className="input"
            type="number"
            placeholder="Ex.: 250"
            value={maxLevel}
            onChange={(e) => setMaxLevel(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Ordenar por</label>
          <select
            className="input"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="exp">EXP/h (bônus)</option>
            <option value="profit">Profit/h</option>
            <option value="level">Level mínimo</option>
          </select>
        </div>
      </div>

      <p className="mb-3 text-xs text-parchment/50">
        {filtered.length} hunt(s) encontrada(s)
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((h) => (
          <HuntCard key={h.slug} hunt={h} />
        ))}
      </div>
    </div>
  );
}
