import { NextResponse } from "next/server";
import { getCreature } from "@/data/creatures";

export function GET(_req: Request, { params }: { params: { slug: string } }) {
  const creature = getCreature(params.slug);
  if (!creature) {
    return NextResponse.json(
      { error: "Criatura não encontrada." },
      { status: 404 },
    );
  }
  return NextResponse.json({ data: creature });
}
