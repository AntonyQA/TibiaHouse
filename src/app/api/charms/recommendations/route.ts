import { NextResponse } from "next/server";
import { CREATURES } from "@/data/creatures";
import { rankForCharm } from "@/lib/charm";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const level = searchParams.get("level");
  const lvl = level ? parseInt(level, 10) : null;

  const pool =
    lvl != null
      ? CREATURES.filter((c) => c.recommendedLevel <= lvl + 30)
      : CREATURES;

  const data = rankForCharm(pool);
  return NextResponse.json({ data, count: data.length });
}
