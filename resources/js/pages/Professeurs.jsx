import { useEffect, useState } from "react";
import api from "../api";

export default function Professeurs() {
  const [professeurs, setProfesseurs] = useState([]);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");

  const load = async () => {
    const res = await api.get("/professeurs");
    setProfesseurs(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/professeurs", { nom, email });
    setNom("");
    setEmail("");
    load();
  };

  const del = async (id) => {
    if (!confirm("Supprimer ce professeur ?")) return;
    await api.delete(`/professeurs/${id}`);
    load();
  };

  return (
    <div>
      <h2>Professeurs</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button>Ajouter</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {professeurs.map((p) => (
            <tr key={p.id}>
              <td>{p.nom}</td>
              <td>{p.email}</td>
              <td>
                <button className="delete" onClick={() => del(p.id)}>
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
