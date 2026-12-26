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
