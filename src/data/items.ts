import type { Item } from "@/lib/types";

// Item catalog. NPC prices and slugs are starting values; refine with TibiaWiki.
// Slugs follow nameToSlug() so creature loot (by name) maps to items automatically.

export const ITEMS: Item[] = [
  { slug: "platinum-coin", name: "Platinum Coin", category: "currency", npcSell: 100, npcBuy: 100 },
  { slug: "demonic-essence", name: "Demonic Essence", category: "creature product", npcSell: 1000 },
  { slug: "soul-orb", name: "Soul Orb", category: "creature product", npcSell: 0 },
  { slug: "white-pearl", name: "White Pearl", category: "valuable", npcSell: 160 },
  { slug: "red-pearl", name: "Red Pearl", category: "valuable", npcSell: 160 },
  { slug: "small-diamond", name: "Small Diamond", category: "valuable", npcSell: 300 },
  { slug: "small-emerald", name: "Small Emerald", category: "valuable", npcSell: 250 },
  { slug: "small-ruby", name: "Small Ruby", category: "valuable", npcSell: 250 },
  { slug: "red-gem", name: "Red Gem", category: "valuable", npcSell: 1000 },
  { slug: "talon", name: "Talon", category: "valuable", npcSell: 0 },
  { slug: "might-ring", name: "Might Ring", category: "equipment", npcSell: 250 },
  { slug: "gold-ring", name: "Gold Ring", category: "valuable", npcSell: 5000 },
  { slug: "boots-of-haste", name: "Boots of Haste", category: "equipment", npcSell: 30000 },
  { slug: "golden-legs", name: "Golden Legs", category: "equipment", npcSell: 30000 },
  { slug: "mastermind-shield", name: "Mastermind Shield", category: "equipment", npcSell: 50000 },
  { slug: "crown-armor", name: "Crown Armor", category: "equipment", npcSell: 12000 },
  { slug: "medusa-shield", name: "Medusa Shield", category: "equipment", npcSell: 9000 },
  { slug: "titan-axe", name: "Titan Axe", category: "equipment", npcSell: 4000 },
  { slug: "onyx-flail", name: "Onyx Flail", category: "equipment" },
  { slug: "magma-coat", name: "Magma Coat", category: "equipment", npcSell: 0 },
  { slug: "wand-of-defiance", name: "Wand of Defiance", category: "equipment", npcSell: 0 },
  { slug: "spellbook-of-dark-mysteries", name: "Spellbook of Dark Mysteries", category: "equipment", npcSell: 0 },
  { slug: "alabaster-vial", name: "Alabaster Vial", category: "creature product", npcSell: 0 },
  { slug: "cluster-of-solace", name: "Cluster of Solace", category: "creature product", npcSell: 0 },
  { slug: "frazzle-tongue", name: "Frazzle Tongue", category: "creature product", npcSell: 0 },
  { slug: "silencer-claws", name: "Silencer Claws", category: "creature product", npcSell: 0 },
  { slug: "pixie-dust", name: "Pixie Dust", category: "creature product", npcSell: 0 },
];

export const ITEM_BY_SLUG = new Map(ITEMS.map((i) => [i.slug, i]));

export function getItem(slug: string): Item | undefined {
  return ITEM_BY_SLUG.get(slug);
}
