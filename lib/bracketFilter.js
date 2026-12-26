export const BRACKET_RULES = {
  2: { nome: "Battlecruiser", budget: 30,  swaps: 10,
       gameChangers: 0, fastMana: 0, extraTurns: 1, combos: false, landDenial: false },
  3: { nome: "Clash",         budget: 80,  swaps: 15,
       gameChangers: 3, fastMana: 0, extraTurns: 1, combos: false, landDenial: false },
  4: { nome: "High-Power",    budget: 200, swaps: 20,
       gameChangers: 6, fastMana: 3, extraTurns: Infinity, combos: true, landDenial: false },
  5: { nome: "Unlimited",     budget: Infinity, swaps: 25,
       gameChangers: Infinity, fastMana: Infinity, extraTurns: Infinity, combos: true, landDenial: true }
};

// Incolla qui la lista ufficiale completa delle Carte Decisive
export const GAME_CHANGERS = new Set([
  "Rhystic Study", "Smothering Tithe", "Cyclonic Rift", "The One Ring",
  "Demonic Tutor", "Vampiric Tutor", "Mystical Tutor", "Enlightened Tutor",
  "Fierce Guardianship", "Deflecting Swat", "Deadly Rollick", "Flawless Maneuver",
  "Oblivion Stone", "Necropotence", "Survival of the Fittest",
  "Food Chain", "Underworld Breach", "Thassa's Oracle",
  "Drannith Magistrate", "Grand Arbiter Augustin IV", "Opposition Agent",
  "Trouble in Pairs", "Esper Sentinel", "Mana Drain", "Force of Will",
  "Jeska's Will", "Teferi's Protection", "Worldly Tutor", "Green Sun's Zenith",
  "Seedborn Muse", "Aura Shards", "Panharmonicon"
]);

// Carte di mana veloce (per il limite del Bracket 4)
export const FAST_MANA = new Set([
  "Mana Crypt", "Mana Vault", "Grim Monolith", "Chrome Mox", "Mox Diamond",
  "Mox Opal", "Jeweled Lotus", "Lotus Petal", "Ancient Tomb", "Cabal Ritual",
  "Dark Ritual", "Seething Song", "Simian Spirit Guide", "Elvish Spirit Guide"
]);

// Carte che danno turni extra
export const EXTRA_TURNS = new Set([
  "Time Warp", "Temporal Manipulation", "Capture of Jingzhou",
  "Nexus of Fate", "Beacon of Tomorrows", "Expropriate",
  "Time Stretch", "Walk the Aeons", "Part the Waterveil"
]);

// Pezzi di combo a due carte
export const TWO_CARD_COMBOS = new Set([
  "Thassa's Oracle", "Demonic Consultation", "Tainted Pact",
  "Kiki-Jiki, Mirror Breaker", "Zealous Conscripts", "Restoration Angel",
  "Splinter Twin", "Pestermite", "Deceiver Exarch",
  "Heliod, Sun-Crowned", "Walking Ballista", "Mikaeus, the Unhallowed",
  "Triskelion", "Food Chain", "Squee, the Immortal"
]);

// Carte che negano le terre in massa
export const MASS_LAND_DENIAL = new Set([
  "Armageddon", "Ravages of War", "Catastrophe", "Winter Orb",
  "Static Orb", "Stasis", "Rising Waters", "Sunder", "Boom // Bust"
]);

export function classificaCarta(nome) {
  return {
    cartaDecisiva: GAME_CHANGERS.has(nome),
    manaVeloce: FAST_MANA.has(nome),
    turnoExtra: EXTRA_TURNS.has(nome),
    comboDueCarte: TWO_CARD_COMBOS.has(nome),
    negaTerre: MASS_LAND_DENIAL.has(nome)
  };
}

export function filtraPerBracket(carte, bracket) {
  const cfg = BRACKET_RULES[bracket] || BRACKET_RULES[3];
  const usati = { gc: 0, fast: 0, extra: 0 };
  const accettate = [];
  const scartate = [];

  const ordinate = [...carte].sort((a, b) => (b.inclusion ?? 0) - (a.inclusion ?? 0));

  for (const c of ordinate) {
    const nome = c.name || c.nome;
    const prezzo = c.price ?? c.prezzo ?? 0;
    const flag = classificaCarta(nome);

    if (prezzo > cfg.budget) {
      scartate.push({ nome, motivo: `Prezzo ${prezzo} € oltre il budget di ${cfg.budget} €` });
      continue;
    }
    if (flag.comboDueCarte && !cfg.combos) {
      scartate.push({ nome, motivo: "Combo a due carte non ammessa" });
      continue;
    }
    if (flag.negaTerre && !cfg.landDenial) {
      scartate.push({ nome, motivo: "Negazione di massa delle terre non ammessa" });
      continue;
    }
    if (flag.turnoExtra && usati.extra >= cfg.extraTurns) {
      scartate.push({ nome, motivo: "Turni extra oltre il limite" });
      continue;
    }
    if (flag.cartaDecisiva) {
      if (usati.gc >= cfg.gameChangers) {
        scartate.push({ nome, motivo: "Carte Decisive oltre il limite" });
        continue;
      }
      if (flag.manaVeloce && usati.fast >= cfg.fastMana) {
        scartate.push({ nome, motivo: "Mana veloce oltre il limite" });
        continue;
      }
    }

    if (flag.cartaDecisiva) usati.gc++;
    if (flag.manaVeloce) usati.fast++;
    if (flag.turnoExtra) usati.extra++;
    accettate.push({ ...c, nome, prezzo, ...flag });

    if (accettate.length >= cfg.swaps) break;
  }

  return {
    bracket: cfg.nome,
    carte: accettate,
    scartate,
    contatori: {
      decisive: `${usati.gc}/${cfg.gameChangers === Infinity ? "∞" : cfg.gameChangers}`,
      manaVeloce: `${usati.fast}/${cfg.fastMana === Infinity ? "∞" : cfg.fastMana}`,
      turniExtra: `${usati.extra}/${cfg.extraTurns === Infinity ? "∞" : cfg.extraTurns}`
    },
    costo: accettate.reduce((s, c) => s + (c.prezzo || 0), 0)
  };
}
