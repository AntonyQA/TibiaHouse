import { NextResponse } from "next/server";
import {
  searchYouTube,
  isYoutubeApiConfigured,
  youtubeSearchUrl,
} from "@/lib/youtube";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  if (!q) {
    return NextResponse.json({ error: "Parâmetro 'q' obrigatório." }, { status: 400 });
  }

  const apiKeyConfigured = isYoutubeApiConfigured();
  if (!apiKeyConfigured) {
    return NextResponse.json({
      data: [],
      apiKeyConfigured: false,
      fallbackUrl: youtubeSearchUrl(q),
    });
  }

  try {
    const data = await searchYouTube(q);
    return NextResponse.json({ data, apiKeyConfigured: true });
  } catch {
    return NextResponse.json(
      {
        data: [],
        apiKeyConfigured: true,
        error: "Falha na busca do YouTube.",
        fallbackUrl: youtubeSearchUrl(q),
      },
      { status: 502 },
    );
  }
}
