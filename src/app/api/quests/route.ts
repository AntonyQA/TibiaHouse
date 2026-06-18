import { NextResponse } from "next/server";
import { QUESTS } from "@/data/quests";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const essential = searchParams.get("essential");
  let data = QUESTS;
  if (essential === "true") data = data.filter((q) => q.essential);
  return NextResponse.json({ data, count: data.length });
}
