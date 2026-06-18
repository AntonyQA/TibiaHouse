import { NextResponse } from "next/server";
import { getItem } from "@/data/items";
import {
  snapshotHistory,
  latestSnapshot,
  variationPct,
  sellAdvice,
} from "@/lib/market";

export function GET(
  _req: Request,
  { params }: { params: { world: string; item: string } },
) {
  const world = decodeURIComponent(params.world);
  const item = getItem(params.item);
  if (!item) {
    return NextResponse.json({ error: "Item não encontrado." }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      item,
      world,
      latest: latestSnapshot(item.slug, world) ?? null,
      history: snapshotHistory(item.slug, world),
      variationPct: variationPct(item.slug, world),
      advice: sellAdvice(item, world),
    },
  });
}
