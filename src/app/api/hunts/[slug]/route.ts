import { NextResponse } from "next/server";
import { getHunt } from "@/data/hunts";

export function GET(
  _req: Request,
  { params }: { params: { slug: string } },
) {
  const hunt = getHunt(params.slug);
  if (!hunt) {
    return NextResponse.json({ error: "Hunt não encontrada." }, { status: 404 });
  }
  return NextResponse.json({ data: hunt });
}
