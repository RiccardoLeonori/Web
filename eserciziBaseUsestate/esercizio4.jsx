import { useState } from "react";

export default function SelettorePizza() {
  const [pizza, setPizza] = useState("");

  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        Scegli la tua pizza preferita:{" "}
        <select value={pizza} onChange={(e) => setPizza(e.target.value)}>
          <option value="">-- Seleziona --</option>
          <option value="Margherita">Margherita</option>
          <option value="Diavola">Diavola</option>
          <option value="Capricciosa">Capricciosa</option>
          <option value="Quattro Formaggi">Quattro Formaggi</option>
          <option value="Bufalina">Bufalina</option>
        </select>
      </label>

      {pizza && <p>Hai scelto: {pizza}</p>}
    </div>
  );
}
