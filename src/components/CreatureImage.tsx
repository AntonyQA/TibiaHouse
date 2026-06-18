"use client";

import { useState } from "react";
import { CreatureAvatar } from "./CreatureAvatar";

// Renders a real creature image when `imageUrl` is set (remote URL or local
// /creatures/<slug>.gif), falling back to the original SVG avatar on error or
// when no image is provided.
export function CreatureImage({
  name,
  slug,
  element,
  imageUrl,
  size = 64,
  className = "",
}: {
  name: string;
  slug: string;
  element?: string;
  imageUrl?: string;
  size?: number;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (imageUrl && !errored) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={name}
        width={size}
        height={size}
        onError={() => setErrored(true)}
        className={`rounded-lg border border-gold/40 bg-ink-800 object-contain ${className}`}
        style={{ width: size, height: size, imageRendering: "pixelated" }}
      />
    );
  }

  return (
    <CreatureAvatar
      name={name}
      seed={slug}
      element={element}
      size={size}
      className={className}
    />
  );
}
