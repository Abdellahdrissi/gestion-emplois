import { useEffect, useState } from "react";
import api from "../api";

export default function Modules() {
  const [modules, setModules] = useState([]);
  const [nom, setNom] = useState("");

  const load = async () => {
    const res = await api.get("/modules");
    setModules(res.data);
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

    await api.post("/modules", { nom });
    setNom("");
    load();
  };

  const del = async (id) => {
    if (!confirm("Supprimer ce module ?")) return;
    await api.delete(`/modules/${id}`);
    load();
  };

  return (
    <div>
      <h2>Modules</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Nom du module"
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
          {modules.map((m) => (
            <tr key={m.id}>
              <td>{m.nom}</td>
              <td>
                <button className="delete" onClick={() => del(m.id)}>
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
