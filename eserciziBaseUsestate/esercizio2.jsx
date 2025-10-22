import { useState } from "react";

export default function CambioColoreTesto() {
  const [colore, setColore] = useState("black");

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ color: colore }}>Ciao Mondo!</h2>
      <button onClick={() => setColore("red")}>Rosso</button>
      <button onClick={() => setColore("green")}>Verde</button>
      <button onClick={() => setColore("blue")}>Blu</button>
    </div>
  );
}
