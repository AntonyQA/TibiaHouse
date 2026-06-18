"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS: { href: string; label: string }[] = [
  { href: "/", label: "Início" },
  { href: "/characters", label: "Personagens" },
  { href: "/hunts", label: "Hunts" },
  { href: "/quests", label: "Quests" },
  { href: "/creatures", label: "Criaturas" },
  { href: "/charms", label: "Charms" },
  { href: "/vocations", label: "Vocações" },
  { href: "/market", label: "Market" },
  { href: "/coins", label: "Tibia Coins" },
  { href: "/calculators/exp", label: "EXP" },
  { href: "/calculators/skills", label: "Skills" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-gold/20 bg-ink-900/85 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="mr-2 flex items-center gap-2">
          <span className="text-xl">🏰</span>
          <span className="font-display text-lg font-bold text-gold-soft">
            TibiaHouse
          </span>
        </Link>
        <ul className="flex flex-wrap items-center gap-1 text-sm">
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-md px-2.5 py-1.5 ${
                    active
                      ? "bg-gold/20 text-gold-soft"
                      : "text-parchment/70 hover:bg-ink-600 hover:text-parchment"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
