// Original, deterministic SVG avatar for a creature. No external assets — works
// offline and matches the "100% original assets" visual direction. Tinted by the
// creature's primary element when provided, else by a hash of the slug.

const ELEMENT_COLORS: Record<string, [string, string]> = {
  fire: ["#7f1d1d", "#f97316"],
  ice: ["#0c4a6e", "#38bdf8"],
  energy: ["#4c1d95", "#a78bfa"],
  earth: ["#365314", "#84cc16"],
  death: ["#3b0764", "#7c3aed"],
  holy: ["#854d0e", "#fbbf24"],
  physical: ["#292524", "#a8a29e"],
};

const ELEMENT_GLYPH: Record<string, string> = {
  fire: "🔥",
  ice: "❄️",
  energy: "⚡",
  earth: "🌿",
  death: "💀",
  holy: "✨",
  physical: "⚔️",
};

/** Picks a creature's primary element for tinting the avatar. Server-safe. */
export function primaryElement(c: {
  strongAgainst?: string[];
  weakTo?: string[];
}): string | undefined {
  return c.strongAgainst?.[0] ?? c.weakTo?.[0];
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function initials(name: string): string {
  const words = name.replace(/[^a-zA-Z ]/g, "").trim().split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function colorsFor(seed: string, element?: string): [string, string] {
  if (element && ELEMENT_COLORS[element]) return ELEMENT_COLORS[element];
  const hue = hash(seed) % 360;
  return [`hsl(${hue} 45% 18%)`, `hsl(${hue} 55% 45%)`];
}

export function CreatureAvatar({
  name,
  seed,
  element,
  size = 64,
  className = "",
}: {
  name: string;
  seed: string;
  element?: string;
  size?: number;
  className?: string;
}) {
  const [dark, light] = colorsFor(seed, element);
  const gradId = `cav-${seed}`;
  const glyph = element ? ELEMENT_GLYPH[element] : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={name}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={dark} />
        </radialGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="14"
        fill={`url(#${gradId})`}
        stroke="#c9a227"
        strokeOpacity="0.6"
        strokeWidth="2"
      />
      {/* subtle inner emblem */}
      <path
        d="M50 18 L74 50 L50 82 L26 50 Z"
        fill="#000"
        fillOpacity="0.12"
      />
      <text
        x="50"
        y="54"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="700"
        fontSize="34"
        fill="#f5ecd2"
      >
        {initials(name)}
      </text>
      {glyph && (
        <text x="50" y="86" textAnchor="middle" fontSize="14">
          {glyph}
        </text>
      )}
    </svg>
  );
}
