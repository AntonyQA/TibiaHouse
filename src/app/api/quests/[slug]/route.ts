import { NextResponse } from "next/server";
import { getQuest } from "@/data/quests";

export function GET(_req: Request, { params }: { params: { slug: string } }) {
  const quest = getQuest(params.slug);
  if (!quest) {
    return NextResponse.json({ error: "Quest não encontrada." }, { status: 404 });
  }
  return NextResponse.json({ data: quest });
}
