import { NextResponse } from "next/server";
import { coinHistory, latestCoinSnapshot } from "@/data/coins";

export function GET(_req: Request, { params }: { params: { world: string } }) {
  const world = decodeURIComponent(params.world);
  const history = coinHistory(world);
  const latest = latestCoinSnapshot(world);
  if (!latest) {
    return NextResponse.json(
      { error: `Sem dados de Tibia Coins para ${world}.` },
      { status: 404 },
    );
  }
  return NextResponse.json({ data: { latest, history } });
}
