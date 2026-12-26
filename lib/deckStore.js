const KEY = "precon-upgrade-decks";

function utente() {
  try {
    const raw = localStorage.getItem("pu-user");
    return raw ? JSON.parse(raw).id : "guest";
  } catch { return "guest"; }
}

export function salvaMazzo(mazzo) {
  const tutti = leggiMazzi();
  const nuovo = { ...mazzo, id: mazzo.id || Date.now().toString(), aggiornato: new Date().toISOString() };
  const idx = tutti.findIndex(m => m.id === nuovo.id);
  if (idx >= 0) tutti[idx] = nuovo; else tutti.push(nuovo);
  localStorage.setItem(KEY, JSON.stringify(tutti));
  return nuovo;
}

export function leggiMazzi() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function eliminaMazzo(id) {
  const tutti = leggiMazzi().filter(m => m.id !== id);
  localStorage.setItem(KEY, JSON.stringify(tutti));
}

export function salvaUtente(u) {
  localStorage.setItem("pu-user", JSON.stringify(u));
}
