import { useEffect, useState } from "react";

export default function Groupes() {
  const [groupes, setGroupes] = useState([]);
  const [nom, setNom] = useState("");

  const load = () =>
    fetch("/groupes")
      .then(res => res.json())
      .then(setGroupes);

  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    await fetch("/groupes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom })
    });
    setNom("");
    load();
  };

  const del = async (id) => {
    if (!confirm("Supprimer ce groupe ?")) return;
    await fetch(`/groupes/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="container">
      <h2>Groupes</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Nom du groupe"
          value={nom}
          onChange={e => setNom(e.target.value)}
          required
        />
        <button>Ajouter</button>
      </form>

      <ul>
        {groupes.map(g => (
          <li key={g.id}>
            {g.nom}
            <button onClick={() => del(g.id)}> ❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
