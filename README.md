# 🏰 TibiaHouse

Plataforma web focada em Tibia (servidor **Descubra**): biblioteca de hunts,
quests, criaturas/charms, preços de Tibia Coins, calculadoras de EXP/skills e
**recomendações personalizadas de hunts** a partir do personagem pesquisado.

Construída com **Next.js 14 (App Router) + TypeScript + TailwindCSS**.

---

## 🚀 Como rodar

Pré-requisito: **Node.js 18.18+** (testado com Node 18.20).

```bash
npm install
npm run dev      # http://localhost:3000
```

Outros comandos:

```bash
npm run build    # build de produção
npm run start    # roda o build de produção
npm test         # testes unitários (Vitest)
npm run lint     # ESLint
```

---

## 🧭 O que já está pronto (MVP)

| Módulo | Rota | Observação |
| --- | --- | --- |
| Home / Dashboard | `/` | Busca rápida, preços de TC, hunts/quests/charm em destaque |
| Busca de personagem | `/characters` → `/characters/[world]/[name]` | **Dados ao vivo** via TibiaData API (cache 5 min) |
| Biblioteca de hunts | `/hunts` e `/hunts/[slug]` | 13 hunts seed, filtros por vocação/risco/level |
| Recomendador de hunts | engine em `src/lib/recommend.ts` | Usado na página do personagem + `/api/recommendations/hunts` |
| Biblioteca de quests | `/quests` e `/quests/[slug]` | Quests essenciais de acesso/área |
| Bestiário / Criaturas | `/creatures` e `/creatures/[slug]` | Stats + loot + onde aparece |
| Ranking de charm | `/charms` | `ease_score = charm / tempo`, ajustado por densidade/HP/level |
| Tibia Coins (Descubra) | `/coins` | Snapshots manuais + histórico + variação |
| Calculadora de EXP | `/calculators/exp` | Fórmula oficial + bônus (stamina/boost/double/prey) |
| Calculadora de Skills | `/calculators/skills` | Magic level e skills de arma/shielding |
| Meta de Vocações | `/vocations` e `/vocations/[voc]` | Wheel of Destiny, rotações, hotkeys (versionado) |
| Market / Itens | `/market` e `/market/[slug]` | Buy/sell avg, variação, Market vs NPC, import CSV |

### API (rotas REST)

```
GET  /api/characters/:world/:name
GET  /api/hunts                       (?vocation= &level=)
GET  /api/hunts/:slug
GET  /api/recommendations/hunts       (?characterName= &goal=  | ?level= &vocation= &goal=)
GET  /api/quests                      (?essential=true)
GET  /api/quests/:slug
GET  /api/creatures
GET  /api/creatures/:slug
GET  /api/charms/recommendations      (?level=)
GET  /api/tibia-coins/:world
POST /api/calculators/exp
POST /api/calculators/skills
GET  /api/vocations/:vocation/guides
GET  /api/vocations/:vocation/rotation
GET  /api/items/search                (?q=)
GET  /api/market/:world/:item
GET  /api/youtube/search              (?q=  — usa YOUTUBE_API_KEY se houver)
```

### Importar preços de Market (CSV)

```bash
npm run import:market                      # usa scripts/market-sample.csv
npm run import:market -- caminho/arquivo.csv
```

CSV: `world,itemSlug,date,buyAvg,sellAvg,source,confidence`. O import faz
upsert por (world + itemSlug + date) em `src/data/market.json` (idempotente).

---

## 🗂️ Estrutura

```
src/
  app/                # páginas (App Router) + rotas /api
  components/         # UI: Navbar, badges, cards, explorers, calculadoras
  data/               # SEED tipado: hunts, quests, creatures, coins, worlds
  lib/                # lógica pura + integrações
    types.ts          # tipos do domínio
    exp.ts            # calculadora de EXP  (+ exp.test.ts)
    skills.ts         # calculadora de skills (+ skills.test.ts)
    recommend.ts      # engine de recomendação (+ recommend.test.ts)
    charm.ts          # ease score de charm
    tibiadata.ts      # cliente da TibiaData API
    cache.ts          # cache TTL em memória
    format.ts         # helpers de formatação
```

Os **dados de referência** (hunts, quests, criaturas, preços de TC) vivem como
módulos TypeScript em `src/data/`. Para adicionar/editar conteúdo, basta editar
esses arquivos — são tipados e validados pelo compilador.

---

## 📊 Como popular dados reais (fontes externas)

> ⚠️ **Sem scraping agressivo.** Respeite `robots.txt`, rate limits, faça cache
> local e sempre credite/linke a fonte original.

- **Personagens** → [TibiaData API](https://tibiadata.com) (`/v4/character/{name}`).
  Já integrado em `src/lib/tibiadata.ts` com cache.
- **Hunts / Quests / Criaturas** → os valores seed são **estimativas** da
  comunidade. Refine com a [TibiaWiki](https://tibia.fandom.com) (cada criatura/
  quest já linka a fonte). Edite os arquivos em `src/data/`.
- **Tibia Coins / Market** → não há API oficial. Atualize `src/data/coins.ts`
  manualmente (Market in-game) ou conecte uma fonte comunitária que permita uso.
  Na Fase 2 isso vira import CSV / painel admin.
- **Vídeos** → integração via YouTube Data API fica para a Fase 2 (apenas embed
  oficial, sem download). Por enquanto há links de busca no YouTube.

---

## 🛣️ Roadmap (Fase 2+)

O MVP usa dados em código e cache em memória para rodar **sem instalar nada**.
Os módulos abaixo estão previstos no spec e ficaram preparados para evoluir:

- [ ] **Banco de dados**: migrar `src/data/*` para **Prisma + PostgreSQL**
      (entidades já mapeadas em `src/lib/types.ts`).
- [ ] **Cache/Jobs**: trocar `cache.ts` por **Redis + BullMQ**.
- [x] **Market / Item Prices**: catálogo de itens, snapshots manuais, **import CSV**
      (`npm run import:market`), variação, decisão Market vs NPC e loot value por
      criatura. Persistência em DB e fontes comunitárias ficam na Fase 2.
- [ ] **Painel Admin**: CRUD de hunts/quests/criaturas, preços de TC, curadoria de vídeos.
- [x] **YouTube Integration**: vídeos curados (embed oficial) por hunt/quest +
      busca dinâmica via `YOUTUBE_API_KEY` (ver `.env.example`). Sem chave, mostra
      curados + link de busca.
- [x] **Imagens de criaturas**: avatar SVG original por criatura (tema por
      elemento) + campo `imageUrl` opcional para imagens reais (ver
      `public/creatures/README.md`).
- [x] **Guias de vocação** (Wheel of Destiny, rotações) em `/vocations`
      (versionados; edição via admin fica na Fase 2).
- [ ] **NextAuth** para login e histórico de buscas/calculadoras.
- [ ] **Testes E2E** com Playwright.

---

## 🧪 Notas de precisão

- A **fórmula de EXP** é a oficial do Tibia (verificada nos testes: lvl 8 = 4200).
- As **constantes de skill** seguem o modelo padrão da comunidade (TibiaWiki) e
  são **estimativas** — ajustáveis em `src/lib/skills.ts`.
- EXP/h, profit/h e tempos de kill das hunts/criaturas são **valores de partida**
  e variam muito por gear, charms, imbuements, skill e mundo.

---

## ⚖️ Aviso legal

Tibia® é marca registrada da **CipSoft GmbH**. Este é um projeto comunitário
**não oficial**. Todo conteúdo de personagem vem da TibiaData API.
