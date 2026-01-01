import { useEffect, useState } from "react";
import api from "../api";

const hours = ["08:00", "10:00", "12:00", "14:00", "16:00"];
const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];

export default function Calendrier() {
  const [seances, setSeances] = useState([]);

  useEffect(() => {
    api.get("/planning").then(res => setSeances(res.data));
  }, []);

  const findSeance = (day, hour) => {
    return seances.find(
      s => s.jour === day && s.heure_debut === hour
    );
  };

  return (
    <div>
      <h2>📅 Emploi du temps</h2>

      <table>
        <thead>
          <tr>
            <th>Heure</th>
            {days.map(d => <th key={d}>{d}</th>)}
          </tr>
        </thead>

        <tbody>
          {hours.map(h => (
            <tr key={h}>
              <td><strong>{h}</strong></td>

              {days.map(d => {
                const s = findSeance(d, h);
                return (
                  <td key={d} className={s ? "slot" : ""}>
                    {s && (
                      <>
                        <div><strong>{s.module.nom}</strong></div>
                        <div>{s.professeur.nom}</div>
                        <div>{s.salle.nom}</div>
                      </>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
