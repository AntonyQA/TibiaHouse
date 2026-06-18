"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Quest } from "@/lib/types";
import { Pill } from "./badges";

export function QuestsExplorer({ quests }: { quests: Quest[] }) {
  const [query, setQuery] = useState("");
  const [onlyEssential, setOnlyEssential] = useState(false);
  const [maxLevel, setMaxLevel] = useState("");

  const filtered = useMemo(() => {
    const lvl = maxLevel ? parseInt(maxLevel, 10) : null;
    return quests
      .filter((q) => {
        if (query && !q.name.toLowerCase().includes(query.toLowerCase()))
          return false;
        if (onlyEssential && !q.essential) return false;
        if (lvl != null && q.levelMin > lvl) return false;
        return true;
      })
      .sort((a, b) => a.levelMin - b.levelMin);
  }, [quests, query, onlyEssential, maxLevel]);

  return (
    <div>
      <div className="card mb-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="label">Buscar</label>
          <input
            className="input"
            placeholder="Nome da quest"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Seu level (≤ mín.)</label>
          <input
            className="input"
            type="number"
            placeholder="Ex.: 100"
            value={maxLevel}
            onChange={(e) => setMaxLevel(e.target.value)}
          />
        </div>
        <label className="flex items-end gap-2 pb-2 text-sm text-parchment/80">
          <input
            type="checkbox"
            checked={onlyEssential}
            onChange={(e) => setOnlyEssential(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          Só essenciais
        </label>
      </div>

      <p className="mb-3 text-xs text-parchment/50">
        {filtered.length} quest(s)
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((q) => (
          <Link
            key={q.slug}
            href={`/quests/${q.slug}`}
            className="card card-hover"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base text-parchment">{q.name}</h3>
              {q.essential && <Pill tone="gold">Essencial</Pill>}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Pill>Lvl {q.levelMin}+</Pill>
              <Pill>{q.difficulty}</Pill>
              <Pill>{q.duration}</Pill>
            </div>
            {q.unlocks.length > 0 && (
              <p className="mt-2 text-xs text-parchment/50">
                Libera: {q.unlocks.join(", ")}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
