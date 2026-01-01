import { useEffect, useState } from "react";
import api from "../api";

export default function Seances() {
  const [data, setData] = useState({
    date: "",
    heure_debut: "",
    duree: "",
    professeur_id: "",
    groupe_id: "",
    salle_id: "",
    module_id: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/seances", data);
      alert("Séance créée");
    } catch (err) {
      alert("Conflit détecté");
    }
  };

  return (
    <form onSubmit={submit}>
      <input type="date" onChange={(e) => setData({ ...data, date: e.target.value })} />
      <input type="time" onChange={(e) => setData({ ...data, heure_debut: e.target.value })} />
      <input type="number" placeholder="Durée" onChange={(e) => setData({ ...data, duree: e.target.value })} />
      <input placeholder="Prof ID" onChange={(e) => setData({ ...data, professeur_id: e.target.value })} />
      <input placeholder="Groupe ID" onChange={(e) => setData({ ...data, groupe_id: e.target.value })} />
      <input placeholder="Salle ID" onChange={(e) => setData({ ...data, salle_id: e.target.value })} />
      <input placeholder="Module ID" onChange={(e) => setData({ ...data, module_id: e.target.value })} />
      <button>Créer séance</button>
    </form>
  );
}

