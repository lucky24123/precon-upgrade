"use client";
import { useState, useEffect, useRef } from "react";
import AuthButton from "../../components/AuthButton";
import InstagramLink from "../../components/InstagramLink";
import SaveDeck, { type SavedCard } from "../../components/SaveDeck";
import { useLang, LangSwitch } from "../../lib/i18n";
import { classificaCarta } from "../../lib/bracketFilter";

type Swap = {
  addImage: string | null;
  cutImage: string | null;
  priceEUR: number | null;
  add: string;
  addSynergy: number;
  addInclusion: number;
  cut: string | null;
  cutSynergy: number | null;
  role?: string;
  manaNote?: string;
  reason: string;
};
type Link = { name: string; url: string };
type BracketInfo = {
  numero: number;
  nome: string;
  budget: number | null;
  cambi: number;
  regole: {
    carteDecisive: number | null;
    manaVeloce: number | null;
    turniExtra: number | null;
    combo: boolean;
    negaTerre: boolean;
  };
};
type Contatori = {
  decisive: string;
  manaVeloce: string;
  turniExtra: string;
};
type Result = {
  cards: SavedCard[];
  input: {
    deck: string;
    commander: string;
    budget: string;
    count: number;
    bracket?: number;
  };
  commanderImage: string | null;
  totalPriceEUR: number;
  priceComplete: boolean;
  selectionNotice: string;
  commander: string;
  deckCount: number;
  total: number;
  missing: string[];
  swaps: Swap[];
  links: Link[];
  warning: string;
  bracket?: BracketInfo;
  contatori?: Contatori;
};

type Fascia = 2 | 3 | 4 | 5;

const BRACKET_PRESET: Record<
  Fascia,
  { nome: string; cambi: number; budget: string }
> = {
  2: { nome: "Battlecruiser", cambi: 10, budget: "30" },
  3: { nome: "Clash", cambi: 15, budget: "80" },
  4: { nome: "High-Power", cambi: 20, budget: "200" },
  5: { nome: "Unlimited", cambi: 25, budget: "" },
};

const pct = (v: number) => `${v >= 0 ? "+" : ""}${Math.round(v * 100)}%`;

const euro = (v: number | null | undefined) =>
  v && v > 0 ? `${v.toFixed(2)} €` : null;

function nomiDaLista(list: string) {
  return list
    .split(/\r?\n/)
    .map((l) => l.replace(/^\d+\s*[xX]?\s*/, "").trim())
    .filter(Boolean);
}

function stimaBracket(list: string): Fascia {
  let gc = 0;
  let fast = 0;
  let extra = 0;
  let combo = false;
  let nega = false;

  for (const nome of nomiDaLista(list)) {
    const f = classificaCarta(nome);
    if (f.cartaDecisiva) gc++;
    if (f.manaVeloce) fast++;
    if (f.turnoExtra) extra++;
    if (f.comboDueCarte) combo = true;
    if (f.negaTerre) nega = true;
  }

  if (nega || gc > 3 || extra > 2) return 5;
  if (combo || gc === 3) return 4;
  if (gc > 0 || fast > 0) return 3;
  return 2;
}

function CardPicture({ src, name }: { src: string | null; name: string }) {
  const { t } = useLang();
  const [failed, F] = useState(false);
  return !src || failed ? (
    <p>
      {t.imageMissing}: {name}
    </p>
  ) : (
    <a href={src} target="_blank" rel="noreferrer">
      <img
        src={src}
        alt={name}
        loading="lazy"
        onError={() => F(true)}
        style={{
          width: "100%",
          maxWidth: 220,
          height: "auto",
          borderRadius: 12,
          display: "block",
          margin: "12px auto",
        }}
      />
    </a>
  );
}

type Precon = {
  name: string;
  set: string;
  year: string;
  commanders: string[];
  list: string;
};

function Riepilogo({ result }: { result: Result }) {
  const prezzo = euro(result.totalPriceEUR);
  const budget = result.input.budget.trim();

  const voci = [
    {
      label: "Budget",
      value: budget ? `${budget} €` : "—",
      muted: !budget,
    },
    {
      label: "Cambi",
      value: String(result.swaps.length),
      muted: result.swaps.length === 0,
    },
    {
      label: "Bracket",
      value: result.bracket
        ? `${result.bracket.numero} · ${result.bracket.nome}`
        : "—",
      muted: !result.bracket,
    },
    {
      label: "Costo stimato",
      value:
        prezzo ?? (result.priceComplete ? "non disponibile" : "prezzi parziali"),
      muted: !prezzo,
    },
  ];

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          gap: 12,
          background: "#18181b",
          border: "1px solid #3f3f46",
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
        }}
      >
        {voci.map((item) => (
          <div key={item.label}>
            <div
              style={{
                fontSize: ".72rem",
                fontWeight: 700,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                color: "#e4e4e7",
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: "1.3rem",
                fontWeight: 800,
                color: item.muted ? "#a1a1aa" : "#ffffff",
              }}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
      {result.contatori && (
        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            fontSize: ".95rem",
            fontWeight: 600,
            marginBottom: 16,
            color: "#f4f4f5",
          }}
        >
          <span>Carte Decisive: {result.contatori.decisive}</span>
          <span>Mana veloce: {result.contatori.manaVeloce}</span>
          <span>Turni extra: {result.contatori.turniExtra}</span>
        </div>
      )}
    </>
  );
}

export default function Home() {
  const { t, lang } = useLang();
  const [commander, C] = useState("");
  const [deck, D] = useState("");
  const [budget, B] = useState("");
  const [count, N] = useState(5);
  const [bracket, setBracket] = useState<Fascia>(3);
  const [rilevato, setRilevato] = useState<Fascia | null>(null);
  const [busy, U] = useState(false);
  const [msg, M] = useState("");
  const [result, R] = useState<Result | null>(null);
  const [precons, P] = useState<Precon[]>([]);
  const [pick, K] = useState(0);
  const [names, NM] = useState<string[]>([]);
  const auto = useRef("");

  useEffect(() => {
    fetch("/api/precon?list=1")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Array.isArray(d.commanders)) NM(d.commanders);
      })
      .catch(() => {});
  }, []);

  function applicaPrecon(list: string) {
    auto.current = list;
    D(list);
    const f = stimaBracket(list);
    setRilevato(f);
    setBracket(f);
    N(BRACKET_PRESET[f].cambi);
    B(BRACKET_PRESET[f].budget);
  }

  useEffect(() => {
    const q = commander.trim();
    if (q.length < 3) {
      P([]);
      return;
    }
    const id = setTimeout(() => {
      fetch(`/api/precon?commander=${encodeURIComponent(q)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const list: Precon[] = d && Array.isArray(d.decks) ? d.decks : [];
          P(list);
          K(0);
          if (list.length) {
            if (!deck.trim() || deck === auto.current) {
              applicaPrecon(list[0].list);
            }
          } else {
            D((cur) =>
              cur === auto.current && cur ? ((auto.current = ""), "") : cur,
            );
          }
        })
        .catch(() => {});
    }, 400);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commander]);

  function usePrecon(i: number) {
    K(i);
    applicaPrecon(precons[i]?.list || "");
  }

  function clearDeck() {
    auto.current = "";
    setRilevato(null);
    D("");
  }

  function scegliBracket(n: Fascia) {
    setBracket(n);
    N(BRACKET_PRESET[n].cambi);
    B(BRACKET_PRESET[n].budget);
  }

  async function run() {
    U(true);
    M(t.loadingUpgrade);
    R(null);
    try {
      const r = await fetch("/api/upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-lang": lang },
        body: JSON.stringify({ commander, deck, budget, count, bracket }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || t.compareFailed);
      R(d);
      M("");
    } catch (e) {
      M(e instanceof Error ? e.message : t.unexpected);
    } finally {
      U(false);
    }
  }

  return (
    <main className="shell">
      <header>
        <a
          href="/"
          className="brand"
          style={{ color: "inherit", textDecoration: "none" }}
        >
          PRECON UPGRADE <span>NO AI</span>
        </a>
        <div className="headright">
          <p>{t.tagline}</p>
          <AuthButton />
          <LangSwitch />
          <InstagramLink />
        </div>
      </header>

      <nav className="links" aria-label={t.navAria}>
        <a href="/migliora">{t.navUpgrade}</a>
        <a href="/crea-mazzo">{t.navBuild}</a>
        <a href="/ban">{t.navBan}</a>
        <a href="/guida/come-funziona">{t.navGuide}</a>
      </nav>

      <section className="hero">
        <label>{t.heroLabel}</label>
        <h1>
          {t.heroTitle1}
          <br />
          <i>{t.heroTitle2}</i>
        </h1>
        <p>{t.heroText}</p>
      </section>

      <section className="panel">
        <label>{t.commander}</label>
        <input
          value={commander}
          onChange={(e) => C(e.target.value)}
          placeholder={t.commanderPh}
          list="precon-commanders"
          autoComplete="off"
        />
        <datalist id="precon-commanders">
          {names.map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>

        {precons.length > 0 && (
          <div className="notice precon-found">
            <p style={{ margin: 0 }}>
              {deck === auto.current && deck
                ? t.preconLoaded(
                    precons[pick]?.name || "",
                    precons[pick]?.set || "",
                    precons[pick]?.year || "",
                  )
                : !deck.trim()
                  ? t.preconEmpty(precons[pick]?.name || precons[0].name)
                  : t.preconAvailable(precons[0].name)}
            </p>
            {rilevato && deck === auto.current && (
              <p style={{ margin: "6px 0 0", fontWeight: 600 }}>
                Fascia rilevata dal precon: Bracket {rilevato} ·{" "}
                {BRACKET_PRESET[rilevato].nome}
              </p>
            )}
            <div className="precon-actions">
              {precons.length > 1 && (
                <select
                  value={pick}
                  onChange={(e) => usePrecon(Number(e.target.value))}
                  aria-label={t.preconChoose}
                >
                  {precons.map((x, i) => (
                    <option key={i} value={i}>
                      {x.name} ({x.set} {x.year})
                    </option>
                  ))}
                </select>
              )}
              {deck !== auto.current && (
                <button type="button" onClick={() => usePrecon(pick)}>
                  {t.preconUse}
                </button>
              )}
              {deck.trim() !== "" && (
                <button type="button" className="secondary" onClick={clearDeck}>
                  {t.preconClear}
                </button>
              )}
            </div>
          </div>
        )}

        <label>
          {t.deckLabel} <small>{t.deckHint}</small>
        </label>
        <textarea
          value={deck}
          onChange={(e) => D(e.target.value)}
          placeholder={"1 Sol Ring\n1 Arcane Signet\n1 Command Tower"}
        />

        <div style={{ margin: "18px 0" }}>
          <label>Fascia di potenza</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {([2, 3, 4, 5] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => scegliBracket(n)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  cursor: "pointer",
                  border: "1px solid #ccc",
                  background: bracket === n ? "#111" : "#fff",
                  color: bracket === n ? "#fff" : "#111",
                }}
              >
                {n} · {BRACKET_PRESET[n].nome}
              </button>
            ))}
          </div>
          <p style={{ margin: "8px 0 0", fontSize: ".85rem", opacity: 0.8 }}>
            {bracket === 5
              ? "Bracket 5: nessun limite di budget, tutte le carte ammesse."
              : `Bracket ${bracket}: budget ${BRACKET_PRESET[bracket].budget} € e ${BRACKET_PRESET[bracket].cambi} cambi consigliati.`}
          </p>
        </div>

        <div className="row">
          <div>
            <label>{t.maxSwaps}</label>
            <select value={count} onChange={(e) => N(Number(e.target.value))}>
              {[3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100].map(
                (n) => (
                  <option key={n} value={n}>
                    {n} {t.upgrades}
                  </option>
                ),
              )}
            </select>
          </div>
          <div>
            <label>{t.budgetNew}</label>
            <input
              value={budget}
              onChange={(e) => B(e.target.value)}
              placeholder={t.budgetPh}
            />
          </div>
        </div>

        <button
          disabled={busy || !commander.trim() || !deck.trim()}
          onClick={run}
        >
          {busy ? t.comparing : t.findUpgrades}
        </button>
        {msg && <p className="notice">{msg}</p>}
        <p className="fine">{t.upgradeFine}</p>
      </section>

      {result && (
        <>
          <section className="panel">
            <SaveDeck
              key={JSON.stringify(result.input)}
              payload={{
                title: `${result.commander} · upgrade`,
                commander: result.commander,
                origin: "upgrade",
                budget_cents: result.input.budget.trim()
                  ? Math.round(
                      Number(result.input.budget.replace(",", ".")) * 100,
                    )
                  : null,
                cards: result.cards,
                input: result.input,
                result,
              }}
            />

            <div className="top">
              <div>
                <label>{t.done}</label>
                <h2>{result.commander}</h2>
                <CardPicture
                  key={result.commanderImage}
                  src={result.commanderImage}
                  name={result.commander}
                />
              </div>
              <small>{t.recognized(result.deckCount, result.total)}</small>
            </div>

            <Riepilogo result={result} />

            {result.missing.length > 0 && (
              <p className="notice">
                {t.notRecognized(result.missing.join(", "))}
              </p>
            )}

            <h3>{t.possibleSwaps}</h3>
            <p>{t.swapsCount(result.swaps.length)}</p>
            {result.selectionNotice && (
              <p className="notice">{result.selectionNotice}</p>
            )}
            <p className="fine">{t.swapFine}</p>

            {result.swaps.map((s, i) => (
              <article className="swap" key={i}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(min(100%,220px),1fr))",
                    gap: 20,
                  }}
                >
                  <div>
                    <div className="pill remove">
                      {t.remove} · {s.cut}
                    </div>
                    <CardPicture
                      key={s.cutImage}
                      src={s.cutImage}
                      name={s.cut || t.cardToRemove}
                    />
                  </div>
                  <div>
                    <div className="pill add">
                      {t.add} · {s.add}
                    </div>
                    <CardPicture
                      key={s.addImage}
                      src={s.addImage}
                      name={s.add}
                    />
                    <p>
                      {t.estPrice}:{" "}
                      {s.priceEUR === null
                        ? t.na
                        : `${s.priceEUR.toFixed(2)} €`}
                    </p>
                  </div>
                </div>
                {s.role && <p className="role-tag">{s.role}</p>}
                <p>
                  {s.reason}
                  {s.manaNote ? ` ${s.manaNote}` : ""}
                </p>
                <small>
                  EDHREC synergy:{" "}
                  {Number.isFinite(s.addSynergy) ? pct(s.addSynergy) : "n/d"} ·{" "}
                  {t.inclusion}:{" "}
                  {Number.isFinite(s.addInclusion) && s.addInclusion > 0
                    ? `${Math.round(s.addInclusion * 100)}%`
                    : "n/d"}
                  {s.cutSynergy !== null
                    ? ` · ${t.cutScore}: ${Number.isFinite(s.cutSynergy) ? pct(s.cutSynergy) : "n/d"}`
                    : ""}
                </small>
              </article>
            ))}

            <p className="notice">{result.warning}</p>
          </section>

          <section className="panel">
            <h2>{t.compareSites}</h2>
            <div className="links">
              {result.links.map((x) => (
                <a key={x.name} href={x.url} target="_blank" rel="noreferrer">
                  {x.name} ↗
                </a>
              ))}
            </div>
          </section>
        </>
      )}

      <footer>
        <p>{t.homeFooter1}</p>
        <p>Impact-Site-Verification: 168e23d6-e6b9-455a-9c91-4d8c3bec6e4f</p>
        <p>{t.homeFooter2}</p>
        {t.homeFooter3}
      </footer>
    </main>
  );
}
