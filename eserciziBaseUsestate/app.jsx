import MostraNascondiTesto from "./esercizi/MostraNascondiTesto";
import CambioColoreTesto from "./esercizi/CambioColoreTesto";
import EchoInput from "./esercizi/EchoInput";
import SelettorePizza from "./esercizi/SelettorePizza";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Esercizi base useState</h1>
      <MostraNascondiTesto />
      <CambioColoreTesto />
      <EchoInput />
      <SelettorePizza />
    </div>
  );
}

export default App;
