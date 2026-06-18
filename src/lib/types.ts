// Core domain types for TibiaHouse.

export type Vocation = "EK" | "RP" | "MS" | "ED" | "Monk";

export const VOCATIONS: Vocation[] = ["EK", "RP", "MS", "ED", "Monk"];

export const VOCATION_LABELS: Record<Vocation, string> = {
  EK: "Elite Knight",
  RP: "Royal Paladin",
  MS: "Master Sorcerer",
  ED: "Elder Druid",
  Monk: "Monk",
};

export type RiskLevel = "baixo" | "médio" | "alto" | "extremo";

export type GroupSize = "solo" | "duo" | "trio" | "party";

export type Goal = "exp" | "profit" | "charm" | "seguranca";

export type DamageElement =
  | "physical"
  | "fire"
  | "energy"
  | "earth"
  | "ice"
  | "death"
  | "holy";

export interface Hunt {
  slug: string;
  name: string;
  area: string;
  city: string;
  levelMin: number;
  levelRecommendedStart: number;
  levelRecommendedEnd: number;
  recommendedVocations: Vocation[];
  group: GroupSize[];
  expRawPerHour: number;
  expBonusPerHour: number;
  profitPerHour: number;
  wastePerHour: number;
  lootPerHour: number;
  risk: RiskLevel;
  mechanicalDifficulty: number; // 1-5
  damageReceived: DamageElement[];
  recommendedElements: DamageElement[];
  creatures: string[]; // creature slugs
  recommendedCharms: string[];
  recommendedImbuements: string[];
  recommendedSupplies: string[];
  route: string;
  howToGet: string;
  summary: string;
  videos: VideoReference[];
  source: string;
}

export interface Quest {
  slug: string;
  name: string;
  levelMin: number;
  difficulty: "fácil" | "médio" | "difícil" | "extremo";
  type: (
    | "acesso"
    | "item"
    | "addon"
    | "outfit"
    | "boss"
    | "área"
    | "promoção"
    | "qualidade de vida"
  )[];
  essential: boolean;
  duration: "rápida" | "média" | "longa";
  rewards: string[];
  requiredItems: string[];
  creatures: string[];
  bosses: string[];
  prerequisites: string[];
  steps: string[];
  unlocks: string[];
  guideUrl: string;
  source: string;
  videos: VideoReference[];
}

export interface Creature {
  slug: string;
  name: string;
  hp: number;
  exp: number;
  difficulty: "trivial" | "fácil" | "médio" | "difícil" | "extremo";
  charmPoints: number;
  bestiaryKills: number;
  estimatedMinutesPerKill: number; // for ease score
  spawnDensity: "baixa" | "média" | "alta";
  loot: string[];
  weakTo: DamageElement[];
  strongAgainst: DamageElement[];
  immuneTo: DamageElement[];
  locations: string[];
  relatedBoss?: string;
  recommendedLevel: number;
  source: string;
  // Optional real image. When absent, an original SVG avatar is rendered.
  // Can be a remote URL or a local path like "/creatures/<slug>.gif".
  imageUrl?: string;
}

export interface VideoReference {
  title: string;
  channel: string;
  url: string;
}

export interface World {
  name: string;
  region: "EU" | "NA" | "SA" | "OCE";
  pvpType: string;
  battleEye: boolean;
}

export interface Item {
  slug: string;
  name: string;
  category:
    | "creature product"
    | "valuable"
    | "equipment"
    | "currency"
    | "rune/potion"
    | "other";
  npcSell?: number; // gold an NPC pays YOU for it
  npcBuy?: number; // gold an NPC charges
  wikiUrl?: string;
}

export interface MarketPriceSnapshot {
  world: string;
  itemSlug: string;
  date: string; // ISO date
  buyAvg: number; // average buy offer (what buyers are paying)
  sellAvg: number; // average sell offer (listing price)
  source: string;
  confidence: number; // 0-1
}

export interface TibiaCoinSnapshot {
  world: string;
  date: string; // ISO date
  goldPer25: number;
  goldPer50: number;
  goldPer100: number;
  goldPer250: number;
  source: string;
}

export interface CharacterProfile {
  name: string;
  level: number;
  vocation: string;
  normalizedVocation: Vocation | null;
  world: string;
  sex?: string;
  guild?: { name: string; rank: string } | null;
  achievementPoints?: number | null;
  residence?: string;
  lastLogin?: string | null;
  accountStatus?: string | null;
  deaths?: { time: string; level: number; reason: string }[];
  fetchedAt: string;
  source: string;
}

// --- Vocation Meta (Wheel of Destiny / spell rotation) ---

export type WheelObjective = "solo" | "team" | "boss" | "profit" | "charm";

export const WHEEL_OBJECTIVE_LABELS: Record<WheelObjective, string> = {
  solo: "Solo hunt",
  team: "Team hunt",
  boss: "Boss",
  profit: "Profit",
  charm: "Charm / Bestiary",
};

export interface LevelBuild {
  range: string; // e.g. "8-100"
  summary: string;
  keyItems: string[];
}

export interface WheelRecommendation {
  objective: WheelObjective;
  focus: string;
}

export interface VocationGuide {
  vocation: Vocation;
  tagline: string;
  identity: string;
  builds: LevelBuild[];
  wheel: WheelRecommendation[];
  mainSpells: string[];
  rotation: string[];
  multiActionSetup: string[];
  hotkeyLayout: string[];
  recommendedCharms: string[];
  recommendedImbuements: string[];
  commonMistakes: string[];
  // Versioning so guides can be flagged outdated after a patch.
  patchVersion: string;
  source: string;
  author: string;
  lastReviewedAt: string; // ISO date
  confidenceScore: number; // 0-1
}
