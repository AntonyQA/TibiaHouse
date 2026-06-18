import { NextResponse } from "next/server";
import { getVocationGuide } from "@/data/vocations";

export function GET(
  _req: Request,
  { params }: { params: { vocation: string } },
) {
  const guide = getVocationGuide(params.vocation);
  if (!guide) {
    return NextResponse.json(
      { error: `Vocação "${params.vocation}" não encontrada.` },
      { status: 404 },
    );
  }
  return NextResponse.json({
    data: {
      vocation: guide.vocation,
      rotation: guide.rotation,
      multiActionSetup: guide.multiActionSetup,
      hotkeyLayout: guide.hotkeyLayout,
      mainSpells: guide.mainSpells,
      patchVersion: guide.patchVersion,
    },
  });
}
