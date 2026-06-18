"use client";

import { useEffect, useState } from "react";
import type { VideoReference } from "@/lib/types";
import {
  youtubeId,
  youtubeThumb,
  youtubeEmbedUrl,
  youtubeSearchUrl,
} from "@/lib/youtube";

interface SuggestedVideo {
  id: string;
  title: string;
  channel: string;
  url: string;
  thumbnail: string;
}

interface ApiResponse {
  data: SuggestedVideo[];
  apiKeyConfigured: boolean;
  fallbackUrl?: string;
}

export function VideoSection({
  query,
  curated = [],
}: {
  query: string;
  curated?: VideoReference[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const [suggested, setSuggested] = useState<SuggestedVideo[]>([]);
  const [apiConfigured, setApiConfigured] = useState<boolean | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState(youtubeSearchUrl(query));

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((j: ApiResponse) => {
        if (cancelled) return;
        setApiConfigured(j.apiKeyConfigured);
        setSuggested(j.data ?? []);
        if (j.fallbackUrl) setFallbackUrl(j.fallbackUrl);
      })
      .catch(() => {
        if (!cancelled) setApiConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  const curatedVids = curated
    .map((v) => ({
      id: youtubeId(v.url),
      title: v.title,
      channel: v.channel,
      url: v.url,
    }))
    .filter((v): v is { id: string; title: string; channel: string; url: string } =>
      Boolean(v.id),
    );

  const hasAny = curatedVids.length > 0 || suggested.length > 0;

  return (
    <div className="space-y-4">
      {curatedVids.length > 0 && (
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-gold-soft/70">
            Selecionados
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {curatedVids.map((v) => (
              <VideoCard
                key={v.id}
                id={v.id}
                title={v.title}
                channel={v.channel}
                active={active === v.id}
                onPlay={() => setActive(active === v.id ? null : v.id)}
              />
            ))}
          </div>
        </div>
      )}

      {suggested.length > 0 && (
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-gold-soft/70">
            Sugeridos (YouTube)
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((v) => (
              <VideoCard
                key={v.id}
                id={v.id}
                title={v.title}
                channel={v.channel}
                thumbnail={v.thumbnail}
                active={active === v.id}
                onPlay={() => setActive(active === v.id ? null : v.id)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="card text-sm text-parchment/60">
        {apiConfigured === false && (
          <p className="mb-2">
            💡 Busca dinâmica desativada — configure{" "}
            <code className="text-gold-soft">YOUTUBE_API_KEY</code> no{" "}
            <code className="text-gold-soft">.env</code> para sugerir vídeos
            automaticamente.
          </p>
        )}
        {!hasAny && apiConfigured !== false && (
          <p className="mb-2">Carregando vídeos…</p>
        )}
        <a
          href={fallbackUrl}
          target="_blank"
          rel="noreferrer"
          className="text-gold-soft hover:underline"
        >
          🔎 Buscar &quot;{query}&quot; no YouTube →
        </a>
      </div>
    </div>
  );
}

function VideoCard({
  id,
  title,
  channel,
  thumbnail,
  active,
  onPlay,
}: {
  id: string;
  title: string;
  channel: string;
  thumbnail?: string;
  active: boolean;
  onPlay: () => void;
}) {
  return (
    <div className="card overflow-hidden p-0">
      <div className="relative aspect-video w-full bg-ink-900">
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`${youtubeEmbedUrl(id)}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={onPlay}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Reproduzir ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnail ?? youtubeThumb(id)}
              alt={title}
              className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
              loading="lazy"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blood/80 text-xl text-white shadow-gold transition group-hover:scale-110">
                ▶
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <p className="line-clamp-2 text-xs text-parchment/80">{title}</p>
        <p className="mt-1 text-[11px] text-parchment/40">{channel}</p>
      </div>
    </div>
  );
}
