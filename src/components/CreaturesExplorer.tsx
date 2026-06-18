"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Creature } from "@/lib/types";
import { Pill } from "./badges";
import { CreatureImage } from "./CreatureImage";
import { primaryElement } from "./CreatureAvatar";
import { easeScore } from "@/lib/charm";
import { formatNumber } from "@/lib/format";

type SortKey = "charm-ease" | "charm-points" | "hp" | "exp" | "name";

export function CreaturesExplorer({ creatures }: { creatures: Creature[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("charm-ease");

  const filtered = useMemo(() => {
    return creatures
      .filter((c) =>
        query
          ? `${c.name} ${c.locations.join(" ")}`
              .toLowerCase()
              .includes(query.toLowerCase())
          : true,
      )
      .sort((a, b) => {
        switch (sort) {
          case "charm-ease":
            return easeScore(b) - easeScore(a);
          case "charm-points":
            return b.charmPoints - a.charmPoints;
          case "hp":
            return a.hp - b.hp;
          case "exp":
            return b.exp - a.exp;
          case "name":
            return a.name.localeCompare(b.name);
        }
      });
  }, [creatures, query, sort]);

  return (
    <div>
      <div className="card mb-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">Buscar</label>
          <input
            className="input"
            placeholder="Nome ou localização"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Ordenar por</label>
          <select
            className="input"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="charm-ease">Mais fácil p/ charm</option>
            <option value="charm-points">Charm points</option>
            <option value="hp">Menor HP</option>
            <option value="exp">Maior EXP</option>
            <option value="name">Nome (A-Z)</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <Link
            key={c.slug}
            href={`/creatures/${c.slug}`}
            className="card card-hover"
          >
            <div className="flex items-start gap-3">
              <CreatureImage
                name={c.name}
                slug={c.slug}
                element={primaryElement(c)}
                imageUrl={c.imageUrl}
                size={56}
              />
              <div className="flex flex-1 items-start justify-between gap-2">
                <h3 className="text-base text-parchment">{c.name}</h3>
                <Pill tone="gold">{c.charmPoints} charm</Pill>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
              <Mini label="HP" value={formatNumber(c.hp)} />
              <Mini label="EXP" value={formatNumber(c.exp)} />
              <Mini label="Ease" value={easeScore(c).toFixed(1)} />
            </div>
            <p className="mt-2 truncate text-xs text-parchment/50">
              {c.locations[0]}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-ink-800/60 px-2 py-1.5">
      <div className="text-[10px] uppercase tracking-wide text-parchment/40">
        {label}
      </div>
      <div className="font-semibold text-gold-soft">{value}</div>
    </div>
  );
}
