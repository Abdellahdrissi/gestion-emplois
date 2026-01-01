import { useState } from "react";
import Professeurs from "./pages/Professeurs";
import Salles from "./pages/Salles";
import Seances from "./pages/Seances";
import Calendrier from "./pages/Calendrier";

export default function App() {
  const [page, setPage] = useState("professeurs");

  return (
    <div className="app">
      <div className="nav">
        <button onClick={() => setPage("professeurs")}>Professeurs</button>
        <button onClick={() => setPage("salles")}>Salles</button>
         <button onClick={() => setPage("seances")}>Séances</button>
         <button onClick={() => setPage("calendrier")}>Calendrier</button>
      </div>

      {page === "professeurs" && <div className="card"><Professeurs /></div>}
      {page === "salles" && <div className="card"><Salles /></div>}
      {page === "seances" && <div className="card"><Seances /></div>}
      {page === "calendrier" && <Calendrier />}
    </div>
  );
}
