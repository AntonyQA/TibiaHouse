// Import market price snapshots from a CSV into src/data/market.json.
//
// Usage:
//   npm run import:market                       (uses scripts/market-sample.csv)
//   npm run import:market -- path/to/file.csv
//
// CSV header (order-independent):
//   world,itemSlug,date,buyAvg,sellAvg,source,confidence
//
// Upserts by (world + itemSlug + date) so re-running is idempotent.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DATA_FILE = resolve(ROOT, "src/data/market.json");

const csvPath = process.argv[2]
  ? resolve(process.cwd(), process.argv[2])
  : resolve(__dirname, "market-sample.csv");

function parseCsv(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
  if (lines.length < 2) return [];
  const header = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(",").map((c) => c.trim());
    const row = {};
    header.forEach((h, i) => (row[h] = cols[i]));
    return row;
  });
}

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

const csvText = readFileSync(csvPath, "utf8");
const rows = parseCsv(csvText);
if (rows.length === 0) {
  console.error(`Nenhuma linha válida em ${csvPath}`);
  process.exit(1);
}

const existing = JSON.parse(readFileSync(DATA_FILE, "utf8"));
const byKey = new Map(
  existing.map((s) => [`${s.world}|${s.itemSlug}|${s.date}`, s]),
);

let inserted = 0;
let updated = 0;
for (const r of rows) {
  if (!r.world || !r.itemSlug || !r.date) {
    console.warn("Linha ignorada (faltam world/itemSlug/date):", r);
    continue;
  }
  const snapshot = {
    world: r.world,
    itemSlug: r.itemSlug,
    date: r.date,
    buyAvg: num(r.buyAvg),
    sellAvg: num(r.sellAvg),
    source: r.source || "CSV import",
    confidence: num(r.confidence, 0.5),
  };
  const key = `${snapshot.world}|${snapshot.itemSlug}|${snapshot.date}`;
  if (byKey.has(key)) updated++;
  else inserted++;
  byKey.set(key, snapshot);
}

const merged = [...byKey.values()].sort(
  (a, b) =>
    a.world.localeCompare(b.world) ||
    a.itemSlug.localeCompare(b.itemSlug) ||
    a.date.localeCompare(b.date),
);

writeFileSync(DATA_FILE, JSON.stringify(merged, null, 2) + "\n", "utf8");

console.log(`Import concluído de ${csvPath}`);
console.log(`  inseridos: ${inserted} | atualizados: ${updated} | total: ${merged.length}`);
