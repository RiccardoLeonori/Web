import { useState } from "react";

export default function MostraNascondiTesto() {
  const [visibile, setVisibile] = useState(false);

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => setVisibile(!visibile)}>
        {visibile ? "Nascondi" : "Mostra"}
      </button>

      {visibile && <p>Ciao! Questo è un testo che puoi mostrare o nascondere.</p>}
    </div>
  );
}
