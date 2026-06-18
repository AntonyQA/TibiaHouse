import { NextResponse } from "next/server";
import { getVocationGuide } from "@/data/vocations";

export function GET(
  _req: Request,
  { params }: { params: { vocation: string } },
) {
  const guide = getVocationGuide(params.vocation);
  if (!guide) {
    return NextResponse.json(
      { error: `Guia de vocação "${params.vocation}" não encontrado.` },
      { status: 404 },
    );
  }
  return NextResponse.json({ data: guide });
}
