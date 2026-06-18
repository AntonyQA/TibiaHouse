import Link from "next/link";
import { fetchCharacter, CharacterNotFoundError } from "@/lib/tibiadata";
import { recommendHunts } from "@/lib/recommend";
import { rankForCharm } from "@/lib/charm";
import { HUNTS } from "@/data/hunts";
import { CREATURES } from "@/data/creatures";
import { expBetweenLevels } from "@/lib/exp";
import { formatNumber, formatDate } from "@/lib/format";
import { VocationBadge, Pill } from "@/components/badges";
import { HuntCard } from "@/components/HuntCard";
import { CharacterSearchForm } from "@/components/CharacterSearchForm";

export const dynamic = "force-dynamic";

export default async function CharacterProfilePage({
  params,
}: {
  params: { world: string; name: string };
}) {
  const name = decodeURIComponent(params.name);
  const searchedWorld = decodeURIComponent(params.world);

  let profile;
  let errorMsg: string | null = null;
  try {
    profile = await fetchCharacter(name);
  } catch (e) {
    errorMsg =
      e instanceof CharacterNotFoundError
        ? e.message
        : "Não foi possível consultar a TibiaData agora. Tente novamente em instantes.";
  }

  if (!profile) {
    return (
      <div className="space-y-4">
        <Link href="/characters" className="text-sm text-gold-soft hover:underline">
          ← Nova busca
        </Link>
        <div className="card border-red-500/40 text-red-200">{errorMsg}</div>
        <div className="card">
          <CharacterSearchForm />
        </div>
      </div>
    );
  }

  const voc = profile.normalizedVocation;
  const recommendations = voc
    ? recommendHunts(HUNTS, { level: profile.level, vocation: voc, goal: "exp" }, 6)
    : [];

  const charmTargets = rankForCharm(
    CREATURES.filter((c) => c.recommendedLevel <= profile.level + 30),
  ).slice(0, 6);

  const expNext = expBetweenLevels(profile.level, profile.level + 1);
  const expPlus50 = expBetweenLevels(profile.level, profile.level + 50);

  return (
    <div className="space-y-8">
      <Link href="/characters" className="text-sm text-gold-soft hover:underline">
        ← Nova busca
      </Link>

      {/* Profile header */}
      <section className="card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl text-gold-soft">{profile.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-parchment/70">
              <span>Level {profile.level}</span>
              {voc ? <VocationBadge vocation={voc} full /> : <Pill>{profile.vocation}</Pill>}
              <Pill>{profile.world}</Pill>
              {profile.world !== searchedWorld && (
                <Pill tone="red">buscado: {searchedWorld}</Pill>
              )}
            </div>
          </div>
          <div className="text-right text-xs text-parchment/50">
            {profile.accountStatus && <div>{profile.accountStatus}</div>}
            {profile.lastLogin && <div>Último login: {formatDate(profile.lastLogin)}</div>}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Field label="Guild" value={profile.guild ? `${profile.guild.name}` : "—"} />
          <Field label="Rank" value={profile.guild?.rank ?? "—"} />
          <Field label="Residência" value={profile.residence ?? "—"} />
          <Field
            label="Achievements"
            value={profile.achievementPoints != null ? formatNumber(profile.achievementPoints) : "—"}
          />
        </div>

        {profile.deaths && profile.deaths.length > 0 && (
          <div className="mt-4">
            <div className="label">Mortes recentes</div>
            <ul className="space-y-1 text-xs text-parchment/60">
              {profile.deaths.map((d, i) => (
                <li key={i}>
                  {formatDate(d.time)} — lvl {d.level}: {d.reason}
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-3 text-xs text-parchment/40">
          Fonte: {profile.source} · cache de 5 min.
        </p>
      </section>

      {/* Recommended hunts */}
      <section>
        <h2 className="section-title">⚔️ Hunts recomendadas</h2>
        {voc ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((r) => (
              <div key={r.hunt.slug} className="space-y-1">
                <HuntCard hunt={r.hunt} />
                <p className="px-1 text-xs text-parchment/50">
                  <span className="text-gold-soft">Score {r.score}</span> ·{" "}
                  {r.reasons[0]}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-sm text-parchment/60">
            Sem vocação definida (personagem ainda sem promoção?). As
            recomendações por vocação aparecem a partir do nível com vocação.
          </div>
        )}
      </section>

      {/* Charm suggestions */}
      <section>
        <h2 className="section-title">✨ Criaturas para charm (compatíveis)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {charmTargets.map((item) => (
            <Link
              key={item.creature.slug}
              href={`/creatures/${item.creature.slug}`}
              className="card card-hover flex items-center justify-between"
            >
              <span className="text-parchment">{item.creature.name}</span>
              <Pill tone="green">
                {item.creature.charmPoints} · score {item.easeScore}
              </Pill>
            </Link>
          ))}
        </div>
      </section>

      {/* EXP estimate */}
      <section>
        <h2 className="section-title">📈 Estimativa de evolução</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="EXP até o próximo level" value={formatNumber(expNext)} card />
          <Field label={`EXP até level ${profile.level + 50}`} value={formatNumber(expPlus50)} card />
          <Link href="/calculators/exp" className="card card-hover flex items-center justify-center text-gold-soft">
            Abrir calculadora de EXP →
          </Link>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  card,
}: {
  label: string;
  value: string;
  card?: boolean;
}) {
  return (
    <div className={card ? "card" : "rounded-md bg-ink-800/60 px-3 py-2"}>
      <div className="text-[10px] uppercase tracking-wide text-parchment/40">
        {label}
      </div>
      <div className="mt-0.5 font-semibold text-parchment">{value}</div>
    </div>
  );
}
