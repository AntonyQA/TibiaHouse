import { NextResponse } from "next/server";
import { searchItems } from "@/lib/market";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const data = searchItems(q);
  return NextResponse.json({ data, count: data.length });
}
