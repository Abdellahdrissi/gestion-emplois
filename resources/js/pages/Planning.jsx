import { useEffect, useState } from "react";

export default function Planning() {
  const [seances, setSeances] = useState([]);

  useEffect(() => {
    fetch("/seances")
      .then(res => res.json())
      .then(setSeances);
  }, []);

  const deleteSeance = async (id) => {
    if (!confirm("Supprimer cette séance ?")) return;
    await fetch(`/seances/${id}`, { method: "DELETE" });
    setSeances(seances.filter(s => s.id !== id));
  };

  return (
    <div className="container">
      <h2>Planning des séances</h2>

      <table border="1" cellPadding="6" width="100%">
        <thead>
          <tr>
            <th>Date</th>
            <th>Heure</th>
            <th>Durée</th>
            <th>Professeur</th>
            <th>Groupe</th>
            <th>Salle</th>
            <th>Module</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {seances.length === 0 && (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                Aucune séance
              </td>
            </tr>
          )}

          {seances.map(s => (
            <tr key={s.id}>
              <td>{s.date}</td>
              <td>{s.heure_debut}</td>
              <td>{s.duree} h</td>
              <td>{s.professeur?.nom}</td>
              <td>{s.groupe?.nom}</td>
              <td>{s.salle?.nom}</td>
              <td>{s.module?.nom}</td>
              <td>
                <button onClick={() => deleteSeance(s.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
