import { NextResponse } from "next/server";
import { fetchCharacter, CharacterNotFoundError } from "@/lib/tibiadata";

export async function GET(
  _req: Request,
  { params }: { params: { world: string; name: string } },
) {
  try {
    const profile = await fetchCharacter(decodeURIComponent(params.name));
    return NextResponse.json({ data: profile });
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
