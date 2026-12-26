export const BRACKETS = {
  2: {
    nome: "Battlecruiser", budget: 30, swaps: 10,
    gameChangers: 0, fastMana: 0, extraTurns: 1, combos: false, landDenial: false,
    setup: "circa 8 turni",
    regole: [
      "Nessuna Carta Decisiva",
      "Nessun mana veloce permanente",
      "Massimo 1 carta che dà turni extra",
      "Nessuna combo a due carte",
      "Nessuna negazione di massa delle terre"
    ]
  },
  3: {
    nome: "Clash", budget: 80, swaps: 15,
    gameChangers: 3, fastMana: 0, extraTurns: 1, combos: false, landDenial: false,
    setup: "circa 7 turni",
    regole: [
      "Fino a 3 Carte Decisive",
      "Nessuna Carta Decisiva di mana veloce",
      "Massimo 1 carta che dà turni extra",
      "Nessuna combo a due carte",
      "Nessuna negazione di massa delle terre"
    ]
  },
  4: {
    nome: "High-Power", budget: 200, swaps: 20,
    gameChangers: 6, fastMana: 3, extraTurns: Infinity, combos: true, landDenial: false,
    setup: "circa 5 turni",
    regole: [
      "Fino a 6 Carte Decisive",
      "Fino a 3 Carte Decisive di mana veloce",
      "Turni extra consentiti",
      "Combo a due carte consentite",
      "Nessuna negazione di massa delle terre"
    ]
  },
  5: {
    nome: "Unlimited", budget: Infinity, swaps: 25,
    gameChangers: Infinity, fastMana: Infinity, extraTurns: Infinity, combos: true, landDenial: true,
    setup: "nessun limite",
    regole: [
      "Carte Decisive illimitate",
      "Mana veloce illimitato",
      "Turni extra consentiti",
      "Combo a due carte consentite",
      "Negazione di massa delle terre consentita"
    ]
  }
};

export function generaUpgrade(precon, consigliate, bracketScelto) {
  const cfg = BRACKETS[bracketScelto];
  const count = { gc: 0, fast: 0, extra: 0 };
  const scelte = [];
  const ordinate = [...consigliate].sort((a, b) => b.inclusione - a.inclusione);

  for (const c of ordinate) {
    if (scelte.length >= cfg.swaps) break;
    if (c.prezzo > cfg.budget) continue;
    if (c.comboDueCarte && !cfg.combos) continue;
    if (c.negaTerre && !cfg.landDenial) continue;
    if (c.turnoExtra && count.extra >= cfg.extraTurns) continue;
    if (c.cartaDecisiva) {
      if (count.gc >= cfg.gameChangers) continue;
      if (c.manaVeloce && count.fast >= cfg.fastMana) continue;
    }
    if (c.cartaDecisiva) count.gc++;
    if (c.manaVeloce) count.fast++;
    if (c.turnoExtra) count.extra++;
    scelte.push(c);
  }

  const tagli = precon
    .filter(c => !c.comandante)
    .sort((a, b) => a.inclusione - b.inclusione)
    .slice(0, scelte.length);

  return {
    cfg, aggiunte: scelte, tagli,
    costo: scelte.reduce((s, c) => s + c.prezzo, 0),
    count
  };
}

export function slug(nome) {
  return nome.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
