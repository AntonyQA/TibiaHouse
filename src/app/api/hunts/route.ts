import { NextResponse } from "next/server";
import { HUNTS } from "@/data/hunts";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const vocation = searchParams.get("vocation");
  const maxLevel = searchParams.get("level");

  let data = HUNTS;
  if (vocation) {
    data = data.filter((h) => h.recommendedVocations.includes(vocation as never));
  }
  if (maxLevel) {
    const lvl = parseInt(maxLevel, 10);
    if (!Number.isNaN(lvl)) data = data.filter((h) => h.levelMin <= lvl);
  }
  return NextResponse.json({ data, count: data.length });
}
