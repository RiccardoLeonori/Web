import { useState } from "react";

export default function EchoInput() {
  const [testo, setTesto] = useState("");

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Scrivi qualcosa..."
        value={testo}
        onChange={(e) => setTesto(e.target.value)}
      />
      <p>Hai scritto: {testo}</p>
    </div>
  );
}
