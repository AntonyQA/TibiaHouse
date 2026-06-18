import { NextResponse } from "next/server";
import { CREATURES } from "@/data/creatures";

export function GET() {
  return NextResponse.json({ data: CREATURES, count: CREATURES.length });
}
