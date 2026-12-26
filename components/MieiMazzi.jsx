"use client";
import { useEffect, useState } from "react";
import { leggiMazzi, eliminaMazzo } from "../lib/deckStore";

export default function MieiMazzi() {
  const [mazzi, setMazzi] = useState([]);
  useEffect(() => setMazzi(leggiMazzi()), []);

  function rimuovi(id) {
    eliminaMazzo(id);
    setMazzi(leggiMazzi());
  }

  if (!mazzi.length) return <p>Non hai ancora salvato mazzi.</p>;

  return (
    <ul>
      {mazzi.map(m => (
        <li key={m.id}>
          <a href={`/mazzo/${m.id}`}>{m.nome || "Mazzo senza nome"}</a>
          <button onClick={() => rimuovi(m.id)}>Elimina</button>
        </li>
      ))}
    </ul>
  );
}
