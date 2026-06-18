import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "TibiaHouse — Hub do Tibia (Descubra)",
  description:
    "Hunts, quests, criaturas, charms, Tibia Coins e calculadoras de EXP/skills com recomendações personalizadas para o servidor Descubra.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
        <footer className="mx-auto mt-12 w-full max-w-6xl px-4 py-8 text-center text-xs text-parchment/40">
          TibiaHouse — projeto comunitário. Dados de personagem via{" "}
          <a
            href="https://tibiadata.com"
            className="text-gold-soft hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            TibiaData API
          </a>
          . Tibia® é marca registrada da CipSoft GmbH. Conteúdo não oficial.
        </footer>
      </body>
    </html>
  );
}
