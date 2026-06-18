import { NextResponse } from "next/server";
import { fetchCharacter, CharacterNotFoundError } from "@/lib/tibiadata";
import { recommendHunts } from "@/lib/recommend";
import { HUNTS } from "@/data/hunts";
import type { Goal, Vocation } from "@/lib/types";
import { VOCATIONS } from "@/lib/types";

const GOALS: Goal[] = ["exp", "profit", "charm", "seguranca"];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const characterName = searchParams.get("characterName");
  const goalParam = (searchParams.get("goal") ?? "exp") as Goal;
  const goal: Goal = GOALS.includes(goalParam) ? goalParam : "exp";

  // Direct params (no character lookup needed)
  const levelParam = searchParams.get("level");
  const vocationParam = searchParams.get("vocation") as Vocation | null;

  let level: number | null = levelParam ? parseInt(levelParam, 10) : null;
  let vocation: Vocation | null =
    vocationParam && VOCATIONS.includes(vocationParam) ? vocationParam : null;

  if (characterName && (!level || !vocation)) {
    try {
      const profile = await fetchCharacter(characterName);
      level = level ?? profile.level;
      vocation = vocation ?? profile.normalizedVocation;
    } catch (e) {
      if (e instanceof CharacterNotFoundError) {
        return NextResponse.json({ error: e.message }, { status: 404 });
      }
      return NextResponse.json(
        { error: "Falha ao consultar TibiaData." },
        { status: 502 },
      );
    }
  }

  if (!level || !vocation) {
    return NextResponse.json(
      { error: "Informe characterName, ou level + vocation." },
      { status: 400 },
    );
  }

  const data = recommendHunts(HUNTS, { level, vocation, goal });
  return NextResponse.json({ data, meta: { level, vocation, goal } });
}
