"use client";
import { useState, useMemo } from "react";
import { BRACKETS, generaUpgrade } from "../lib/brackets";
import "./UpgradeBracket.css";

export default function UpgradeBracket({ precon = [], consigliate = [] }) {
  const [bracket, setBracket] = useState(2);
  const { cfg, aggiunte, tagli, costo, count } = useMemo(
    () => generaUpgrade(precon, consigliate, bracket),
    [precon, consigliate, bracket]
  );

  return (
    <section className="ub">
      <div className="ub-tabs">
        {Object.entries(BRACKETS).map(([n, b]) => (
          <button key={n}
            onClick={() => setBracket(Number(n))}
            className={bracket === Number(n) ? "ub-tab ub-attivo" : "ub-tab"}>
            {n} · {b.nome}
          </button>
        ))}
      </div>

      <div className="ub-riepilogo">
        <span><strong>{cfg.nome}</strong></span>
        <span>Budget: {cfg.budget === Infinity ? "nessuno" : cfg.budget + " €"}</span>
        <span>Cambi: {cfg.swaps}</span>
        <span>Partita: {cfg.setup}</span>
        <span>Costo stimato: {costo.toFixed(2)} €</span>
      </div>

      <details className="ub-regole">
        <summary>Regole del Bracket {bracket}</summary>
        <ul>{cfg.regole.map(r => <li key={r}>{r}</li>)}</ul>
      </details>

      <div className="ub-contatori">
        <span>Carte Decisive: {count.gc}/{cfg.gameChangers === Infinity ? "∞" : cfg.gameChangers}</span>
        <span>Mana veloce: {count.fast}/{cfg.fastMana === Infinity ? "∞" : cfg.fastMana}</span>
        <span>Turni extra: {count.extra}/{cfg.extraTurns === Infinity ? "∞" : cfg.extraTurns}</span>
      </div>

      <div className="ub-colonne">
        <div>
          <h3>Cosa aggiungere</h3>
          <ul>
            {aggiunte.map(c => (
              <li key={c.nome}>
                {c.nome} — {c.prezzo.toFixed(2)} €
                {c.cartaDecisiva && <em> · Decisiva</em>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Cosa togliere</h3>
          <ul>{tagli.map(c => <li key={c.nome}>{c.nome}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
