// TibiaData API v4 client for character search.
// Docs: https://tibiadata.com/  |  Endpoint: https://api.tibiadata.com/v4/character/{name}
// Respectful usage: results are cached (see cache.ts) to avoid rate-limit abuse.

import { cached } from "./cache";
import type { CharacterProfile } from "./types";
import { normalizeVocation } from "./vocation";

const BASE = "https://api.tibiadata.com/v4";
const TTL_SECONDS = 300; // 5 min cache per character

interface TibiaDataDeath {
  time: string;
  level: number;
  reason: string;
}

interface TibiaDataCharacter {
  name: string;
  level: number;
  vocation: string;
  world: string;
  sex?: string;
  residence?: string;
  guild?: { name: string; rank: string } | null;
  achievement_points?: number;
  last_login?: string;
  account_status?: string;
}

export class CharacterNotFoundError extends Error {}
export class CharacterApiError extends Error {}

export async function fetchCharacter(
  name: string,
): Promise<CharacterProfile> {
  const key = `character:${name.toLowerCase().trim()}`;
  return cached(key, TTL_SECONDS, async () => {
    const url = `${BASE}/character/${encodeURIComponent(name.trim())}`;
    let res: Response;
    try {
      res = await fetch(url, {
        headers: { Accept: "application/json" },
        // Next.js fetch cache hint
        next: { revalidate: TTL_SECONDS },
      });
    } catch (e) {
      throw new CharacterApiError(
        `Falha ao contatar TibiaData: ${(e as Error).message}`,
      );
    }

    if (!res.ok) {
      throw new CharacterApiError(`TibiaData retornou status ${res.status}`);
    }

    const json = (await res.json()) as {
      character?: {
        character?: TibiaDataCharacter;
        deaths?: TibiaDataDeath[];
      };
    };

    const char = json.character?.character;
    if (!char || !char.name) {
      throw new CharacterNotFoundError(`Personagem "${name}" não encontrado.`);
    }

    const deaths = (json.character?.deaths ?? []).slice(0, 5).map((d) => ({
      time: d.time,
      level: d.level,
      reason: d.reason,
    }));

    return {
      name: char.name,
      level: char.level,
      vocation: char.vocation,
      normalizedVocation: normalizeVocation(char.vocation),
      world: char.world,
      sex: char.sex,
      guild: char.guild ?? null,
      achievementPoints: char.achievement_points ?? null,
      residence: char.residence,
      lastLogin: char.last_login ?? null,
      accountStatus: char.account_status ?? null,
      deaths,
      fetchedAt: new Date().toISOString(),
      source: "TibiaData API v4",
    } satisfies CharacterProfile;
  });
}
