"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { WORLDS, DEFAULT_WORLD } from "@/data/worlds";

export function CharacterSearchForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [world, setWorld] = useState(DEFAULT_WORLD);
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setLoading(true);
    router.push(
      `/characters/${encodeURIComponent(world)}/${encodeURIComponent(trimmed)}`,
    );
  }

  return (
    <form
      onSubmit={submit}
      className={compact ? "flex flex-col gap-2 sm:flex-row" : "grid gap-3 sm:grid-cols-[1fr_auto_auto]"}
    >
      <div>
        {!compact && <label className="label">Nome do personagem</label>}
        <input
          className="input"
          placeholder="Ex.: Bubble"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div>
        {!compact && <label className="label">Mundo</label>}
        <select
          className="input"
          value={world}
          onChange={(e) => setWorld(e.target.value)}
        >
          {WORLDS.map((w) => (
            <option key={w.name} value={w.name}>
              {w.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-end">
        <button className="btn-gold w-full" disabled={loading}>
          {loading ? "Buscando…" : "🔍 Buscar"}
        </button>
      </div>
    </form>
  );
}
