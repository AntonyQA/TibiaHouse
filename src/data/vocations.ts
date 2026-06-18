import type { VocationGuide, Vocation } from "@/lib/types";

// Meta guides são CONTEÚDO EDITÁVEL — o meta muda a cada patch. Cada guia carrega
// patchVersion / lastReviewedAt / confidenceScore para poder ser marcado como
// "outdated" no futuro painel admin. Os valores abaixo são um ponto de partida.

export const VOCATION_GUIDES: VocationGuide[] = [
  {
    vocation: "EK",
    tagline: "Tank de área e controle de mobs",
    identity:
      "Pós-rebalance, o Elite Knight é o melhor controlador de área em grupo: segura mobs, gera muita ameaça e sustenta com vampirismo. Dano em pacotes (exori mas/gran) brilha em hunts densas; em solo depende de bom skill e charms ofensivos.",
    builds: [
      {
        range: "8-130",
        summary: "Fase de skill. Treine com exercise weapons e hunts densas.",
        keyItems: ["Arma 1H + escudo bom", "Stone Skin Amulet", "Might Ring"],
      },
      {
        range: "130-250",
        summary: "Comece imbuements de life leech/crit e charms ofensivos.",
        keyItems: ["Falcon/Cobra set se possível", "Prismatic gear", "Supreme Cube"],
      },
      {
        range: "250+",
        summary: "Foco em Wheel ofensiva, multi-floor team hunts e bosses.",
        keyItems: ["Soulwar/Naga set", "Gnome armor", "Resistance gear por elemento"],
      },
    ],
    wheel: [
      { objective: "solo", focus: "Vida + life leech, mitigação e dano físico sustentável." },
      { objective: "team", focus: "Mitigação máxima e controle (Beam/Front sweep), foco em segurar a frente." },
      { objective: "boss", focus: "Mitigação + Avatar of Steel; priorize sobrevivência e ameaça." },
      { objective: "profit", focus: "Equilíbrio de mitigação/dano para limpar spawns valiosos rápido." },
      { objective: "charm", focus: "Dano em área para acumular bestiary/charm em mobs fracos." },
    ],
    mainSpells: [
      "Exori Gran (Strong Ethereal/Brutal Strike)",
      "Exori (Brutal Strike)",
      "Exori Mas (Groundshaker)",
      "Exori Min / Front Sweep / Annihilation",
      "Utito Tempo (Berserk) / Blood Rage stance",
      "Exura Ico / Exura Gran (healing manual)",
    ],
    rotation: [
      "Mantenha o auto attack sempre ativo.",
      "Abra o pacote com Exori Gran para puxar e dar burst.",
      "Use Exori quando o alvo estiver colado.",
      "Exori Mas quando estiver cercado por vários mobs.",
      "Exori Min / Front Sweep conforme o posicionamento (linha vs. cone).",
      "Ative Utito Tempo / stance de Blood Rage conforme o risco da sala.",
      "Mantenha o healing em hotkey SEPARADA para controle manual.",
    ],
    multiActionSetup: [
      "Multi-action apenas para sequências seguras (ex.: stance + exori em mob fraco).",
      "NUNCA coloque emergency healing dentro de macro de ataque — heal sempre manual e isolado.",
      "Separe 'pull' (exori gran) do 'cleave' (exori mas) em teclas distintas.",
    ],
    hotkeyLayout: [
      "1 = Exori Gran  ·  2 = Exori  ·  3 = Exori Mas  ·  4 = Front Sweep",
      "Q/E = Utito Tempo / Blood Rage  ·  F = Exura Gran  ·  R = Exura Ico",
      "Potions em teclas dedicadas (ex.: 5 = health, 6 = mana/spirit).",
    ],
    recommendedCharms: ["Low Blow", "Divine Wrath", "Gut", "Scavenge", "Dodge"],
    recommendedImbuements: ["Vampirism (life leech)", "Strike (crit)", "Void (mana leech)", "Bash (skill)"],
    commonMistakes: [
      "Travar o healing dentro de macro de ataque e morrer por falta de cura manual.",
      "Spammar Exori Mas com poucos mobs (desperdício de mana).",
      "Ignorar resistência elemental da hunt e tomar dano desnecessário.",
    ],
    patchVersion: "Summer Update 2025 (pós-rebalance)",
    source: "Comunidade / conhecimento geral",
    author: "TibiaHouse seed",
    lastReviewedAt: "2026-06-17",
    confidenceScore: 0.7,
  },
  {
    vocation: "RP",
    tagline: "DPS à distância versátil e seguro",
    identity:
      "O Royal Paladin combina dano à distância consistente com boa sobrevivência e mobilidade. Escala muito bem com gear e Wheel, sendo forte em solo e excelente em bosses pela flexibilidade entre single-target e área.",
    builds: [
      {
        range: "8-100",
        summary: "Distance skill + magic level. Use elemental/diamond arrows.",
        keyItems: ["Bow/Crossbow bom", "Elemental arrows", "Boots of Haste"],
      },
      {
        range: "100-250",
        summary: "Imbuements de dano elemental e mobilidade; comece Wheel.",
        keyItems: ["Falcon Bow/Cobra Crossbow", "Prismatic set", "Ring of Souls"],
      },
      {
        range: "250+",
        summary: "Foco em burst (Divine Grenade/Barrage) e team hunts de alto EXP.",
        keyItems: ["Eldritch/Soulwar gear", "Gnome set", "Resistance por elemento"],
      },
    ],
    wheel: [
      { objective: "solo", focus: "Sustain + Divine Empowerment; dano elemental conforme arma." },
      { objective: "team", focus: "Área (Divine Caldera/Barrage) e suporte com Strong Haste." },
      { objective: "boss", focus: "Burst single-target (Divine Grenade) + mobilidade para dodge." },
      { objective: "profit", focus: "Dano de área para limpar rápido mantendo waste baixo." },
      { objective: "charm", focus: "Single-target eficiente em mobs com bom charm/loot." },
    ],
    mainSpells: [
      "Diamond / elemental arrows (conforme hunt)",
      "Divine Missile (exori san)",
      "Divine Caldera (exevo mas san) — área",
      "Divine Grenade / Divine Barrage (burst da Wheel)",
      "Strong Ethereal Spear",
      "Exura Gran San (healing) / Utani Hur (haste)",
    ],
    rotation: [
      "Selecione a munição elemental certa para a fraqueza da hunt.",
      "Em pacotes, abra com Divine Caldera para área.",
      "Use Divine Missile / Strong Ethereal Spear no alvo prioritário.",
      "Solte Divine Grenade/Barrage quando disponível para burst.",
      "Mantenha Utani Hur ativo para kite quando necessário.",
      "Healing e haste/stance em hotkeys SEPARADAS do ataque.",
    ],
    multiActionSetup: [
      "Macro seguro: troca de munição + Divine Missile.",
      "Mantenha kite (haste) e cura fora de qualquer macro automático.",
      "Tecla separada para Divine Caldera vs. single-target.",
    ],
    hotkeyLayout: [
      "1 = Divine Missile  ·  2 = Divine Caldera  ·  3 = Strong Ethereal Spear",
      "4 = Divine Grenade/Barrage  ·  Q = Utani Hur  ·  F = Exura Gran San",
      "Munições em teclas dedicadas (ex.: 7/8/9 por elemento).",
    ],
    recommendedCharms: ["Divine Wrath", "Low Blow", "Curse", "Scavenge", "Dodge"],
    recommendedImbuements: ["Vampirism (life leech)", "Strike (crit)", "Void (mana leech)", "Swiftness"],
    commonMistakes: [
      "Usar munição errada para a fraqueza da hunt (perde muito DPS).",
      "Ficar parado tomando dano em vez de kitar com haste.",
      "Esquecer de reabastecer munição/soul points em hunts longas.",
    ],
    patchVersion: "Summer Update 2025 (pós-rebalance)",
    source: "Comunidade / conhecimento geral",
    author: "TibiaHouse seed",
    lastReviewedAt: "2026-06-17",
    confidenceScore: 0.7,
  },
  {
    vocation: "MS",
    tagline: "Dano mágico de área explosivo",
    identity:
      "O Master Sorcerer é o maior dano mágico de área e single-target burst do jogo, à custa de fragilidade. Domina hunts de spawn denso com waves/beams e runas, mas exige bom gerenciamento de mana e posicionamento.",
    builds: [
      {
        range: "8-100",
        summary: "Magic level é prioridade. Treine ML e use waves baratos.",
        keyItems: ["Wand of Vortex→Inferno", "Mana potions", "Boots of Haste"],
      },
      {
        range: "100-250",
        summary: "Imbuements de dano mágico/critico; comece runas SD.",
        keyItems: ["Cobra Wand", "Prismatic set", "Sudden Death runes"],
      },
      {
        range: "250+",
        summary: "Foco em Wheel de burst e team hunts; gestão de mana é tudo.",
        keyItems: ["Eldritch/Soulwar gear", "Gnome set", "Ring of Souls"],
      },
    ],
    wheel: [
      { objective: "solo", focus: "Mana sustain + dano; foque sobreviver e não ficar OOM." },
      { objective: "team", focus: "Burst de área máximo (waves/beams + Rage of the Skies)." },
      { objective: "boss", focus: "Single-target (SD rune + strikes) e mitigação mágica." },
      { objective: "profit", focus: "Limpar spawns rápido com waves, controlando waste de runas." },
      { objective: "charm", focus: "Área para acumular bestiary em mobs fracos rapidamente." },
    ],
    mainSpells: [
      "Energy Wave (exevo vis hur)",
      "Great Energy Beam (exevo gran mas vis)",
      "Sudden Death rune (adori gran mort)",
      "Rage of the Skies (exevo gran mas vis/flam)",
      "Energy Strike / Wound Cleansing",
      "Exura Vita / Utamo Vita (mana shield) — conforme situação",
    ],
    rotation: [
      "Escolha o elemento (energy/fire) conforme a fraqueza da hunt.",
      "Abra pacotes com Energy Wave / Great Energy Beam.",
      "Use Rage of the Skies em aglomerados grandes.",
      "Aplique SD rune no alvo prioritário/tankudo.",
      "Stance elemental/crippling quando disponível.",
      "Healing e mana management em hotkeys separadas — vigie a mana o tempo todo.",
    ],
    multiActionSetup: [
      "Macro seguro: stance elemental + wave.",
      "SD rune pode ir em macro de single-target, mas heal sempre manual.",
      "Não automatize Utamo Vita (mana shield) — ative conscientemente.",
    ],
    hotkeyLayout: [
      "1 = Energy Wave  ·  2 = Great Energy Beam  ·  3 = Rage of the Skies",
      "4 = SD rune  ·  Q = stance  ·  F = Exura Vita  ·  5 = mana potion",
      "Runas em teclas dedicadas; mantenha contador de mana visível.",
    ],
    recommendedCharms: ["Divine Wrath", "Freeze", "Curse", "Scavenge", "Vampiric Embrace"],
    recommendedImbuements: ["Void (mana leech)", "Strike (crit)", "Vampirism", "Intense Healing"],
    commonMistakes: [
      "Ficar OOM no meio do pacote por não gerenciar mana.",
      "Usar elemento errado contra a imunidade da criatura.",
      "Posicionar-se mal e tomar dano de área desnecessário (fragilidade alta).",
    ],
    patchVersion: "Summer Update 2025 (pós-rebalance)",
    source: "Comunidade / conhecimento geral",
    author: "TibiaHouse seed",
    lastReviewedAt: "2026-06-17",
    confidenceScore: 0.7,
  },
  {
    vocation: "ED",
    tagline: "Dano de gelo/terra + melhor sustain mágico",
    identity:
      "O Elder Druid entrega forte dano de área (gelo/terra) com o melhor healing do jogo, sendo o suporte mágico ideal em team e muito sólido em solo. Versátil para alternar entre limpar spawns e segurar o time vivo.",
    builds: [
      {
        range: "8-100",
        summary: "Magic level primeiro; use ice waves e cure o próprio kit.",
        keyItems: ["Wand/Rod de gelo", "Mana potions", "Boots of Haste"],
      },
      {
        range: "100-250",
        summary: "Imbuements mágicos; comece Avalanche/Terra runes.",
        keyItems: ["Cobra Rod", "Prismatic set", "Avalanche runes"],
      },
      {
        range: "250+",
        summary: "Wheel de burst/sustain; pilar de healing em team hunts.",
        keyItems: ["Eldritch/Soulwar gear", "Gnome set", "Ring of Souls"],
      },
    ],
    wheel: [
      { objective: "solo", focus: "Sustain + dano; aproveite o healing forte para ir mais fundo." },
      { objective: "team", focus: "Healing/suporte (Mass Healing) + área de gelo/terra." },
      { objective: "boss", focus: "Mantém o time vivo + single-target com runas." },
      { objective: "profit", focus: "Área para limpar spawns valiosos com baixo risco." },
      { objective: "charm", focus: "Área de gelo para farmar bestiary em mobs fracos." },
    ],
    mainSpells: [
      "Ice Wave (exevo frigo hur) / Strong Ice Wave",
      "Eternal Winter (exevo gran mas frigo) — área",
      "Avalanche / Terra rune",
      "Terra Wave (exevo tera hur)",
      "Mass Healing (exura gran mas res) — suporte",
      "Exura Vita / Heal Friend (exura sio)",
    ],
    rotation: [
      "Escolha gelo ou terra conforme a fraqueza da hunt.",
      "Abra pacotes com Eternal Winter / Ice Wave.",
      "Aplique Avalanche rune no alvo prioritário.",
      "Em team, intercale Mass Healing / Heal Friend conforme o dano recebido.",
      "Stance elemental/crippling quando aplicável.",
      "Healing manual e mana management sempre em hotkeys separadas.",
    ],
    multiActionSetup: [
      "Macro seguro: stance + ice wave.",
      "Heal Friend e Mass Healing manuais (reação ao time), nunca automáticos.",
      "Avalanche rune pode ir em macro de single-target.",
    ],
    hotkeyLayout: [
      "1 = Eternal Winter  ·  2 = Ice Wave  ·  3 = Avalanche rune",
      "4 = Terra Wave  ·  Q = stance  ·  F = Exura Vita  ·  G = Heal Friend",
      "5 = mana potion; mantenha mana e a vida do time visíveis.",
    ],
    recommendedCharms: ["Freeze", "Divine Wrath", "Curse", "Scavenge", "Vampiric Embrace"],
    recommendedImbuements: ["Void (mana leech)", "Strike (crit)", "Vampirism", "Intense Healing"],
    commonMistakes: [
      "Focar tanto em healing que esquece de dar dano (EXP cai).",
      "Usar elemento errado contra a imunidade da criatura.",
      "Gastar mana à toa e não conseguir sustentar o time no aperto.",
    ],
    patchVersion: "Summer Update 2025 (pós-rebalance)",
    source: "Comunidade / conhecimento geral",
    author: "TibiaHouse seed",
    lastReviewedAt: "2026-06-17",
    confidenceScore: 0.7,
  },
  {
    vocation: "Monk",
    tagline: "Vocação nova — melee espiritual (meta em evolução)",
    identity:
      "O Monk é a vocação mais recente: um lutador corpo-a-corpo (Fist Fighting) que gerencia recursos espirituais (Harmonia/Serenidade) e alterna 'virtudes'/stances para equilibrar dano, sustain e mitigação. Por ser novo, o meta ainda está se consolidando — trate este guia como base e ajuste conforme atualizações.",
    builds: [
      {
        range: "8-100",
        summary: "Treine Fist Fighting e magic level base; aprenda o ciclo de recursos.",
        keyItems: ["Equipamento de punho/monk", "Health/mana potions"],
      },
      {
        range: "100-250",
        summary: "Imbuements ofensivos/sustain; aprofunde a gestão de Harmonia/Serenidade.",
        keyItems: ["Set específico de Monk", "Prismatic/resistance gear"],
      },
      {
        range: "250+",
        summary: "Otimize a Wheel e o timing das virtudes para solo/team/boss.",
        keyItems: ["Gear de endgame", "Resistência por elemento"],
      },
    ],
    wheel: [
      { objective: "solo", focus: "Sustain + dano físico; mantenha o ciclo de recursos estável." },
      { objective: "team", focus: "Mitigação/controle e burst em janelas seguras." },
      { objective: "boss", focus: "Sobrevivência + burst nas janelas de virtude ofensiva." },
      { objective: "profit", focus: "Limpeza eficiente mantendo waste baixo." },
      { objective: "charm", focus: "Dano em mobs fracos para acumular bestiary." },
    ],
    mainSpells: [
      "Ataques de Fist Fighting (recurso Harmonia/Serenidade)",
      "Habilidade de burst espiritual (gasta recurso acumulado)",
      "Stance/virtude defensiva (mitigação)",
      "Stance/virtude ofensiva (dano)",
      "Cura/sustain própria — em hotkey separada",
    ],
    rotation: [
      "Construa recurso (Harmonia/Serenidade) com ataques básicos.",
      "Abra a janela ofensiva com a virtude/stance de dano.",
      "Gaste o recurso acumulado no burst no momento certo.",
      "Alterne para a virtude defensiva quando o dano recebido subir.",
      "Healing/sustain sempre manual e isolado do macro de ataque.",
    ],
    multiActionSetup: [
      "Por ser meta novo, evite macros agressivos até dominar o ciclo de recursos.",
      "Mantenha cura e troca de stance manuais.",
    ],
    hotkeyLayout: [
      "1 = ataque/builder  ·  2 = burst espiritual  ·  3 = stance ofensiva",
      "4 = stance defensiva  ·  F = cura  ·  5 = potion",
      "Layout sujeito a mudança conforme o meta amadurece.",
    ],
    recommendedCharms: ["Low Blow", "Divine Wrath", "Dodge", "Gut", "Scavenge"],
    recommendedImbuements: ["Vampirism (life leech)", "Strike (crit)", "Void (mana leech)"],
    commonMistakes: [
      "Gastar o recurso espiritual no momento errado (desperdiça o burst).",
      "Negligenciar a stance defensiva e morrer em picos de dano.",
      "Seguir builds desatualizadas — o meta de Monk muda rápido.",
    ],
    patchVersion: "Introdução do Monk (2025) — meta inicial",
    source: "Conhecimento geral (estrutura genérica, conteúdo a refinar)",
    author: "TibiaHouse seed",
    lastReviewedAt: "2026-06-17",
    confidenceScore: 0.45,
  },
];

export const GUIDE_BY_VOCATION = new Map<Vocation, VocationGuide>(
  VOCATION_GUIDES.map((g) => [g.vocation, g]),
);

export function getVocationGuide(vocation: string): VocationGuide | undefined {
  const key = vocation.toUpperCase() === "MONK" ? "Monk" : vocation.toUpperCase();
  return GUIDE_BY_VOCATION.get(key as Vocation);
}
