import { useEffect, useState } from "react";
import api from "../api";

export default function Salles() {
  const [salles, setSalles] = useState([]);
  const [nom, setNom] = useState("");

  const load = async () => {
    const res = await api.get("/salles");
    setSalles(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (!nom) {
      alert("Nom obligatoire");
      return;
    }

    await api.post("/salles", { nom });
    setNom("");
    load();
  };

  const del = async (id) => {
    if (!confirm("Supprimer cette salle ?")) return;
    await api.delete(`/salles/${id}`);
    load();
  };

  return (
    <div>
      <h2>Salles</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Nom de la salle"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {salles.map((s) => (
            <tr key={s.id}>
              <td>{s.nom}</td>
              <td>
                <button className="delete" onClick={() => del(s.id)}>
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
