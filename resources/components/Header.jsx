export default function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <h3>Gestion EDT</h3>

      <button onClick={() => setPage("dashboard")}>🏠 Dashboard</button>
      <button onClick={() => setPage("professeurs")}>👨‍🏫 Professeurs</button>
      <button onClick={() => setPage("salles")}>🏫 Salles</button>
      <button onClick={() => setPage("groupes")}>👥 Groupes</button>
      <button onClick={() => setPage("modules")}>📘 Modules</button>
      <button onClick={() => setPage("seances")}>🕒 Séances</button>
      <button onClick={() => setPage("planning")}>📋 Planning</button>
      <button onClick={() => setPage("calendrier")}>📅 Calendrier</button>
    </div>
  );
}
