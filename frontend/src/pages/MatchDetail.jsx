import React from "react";
import { useParams, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TrendingNews from "../components/TrendingNews";
import "../styles/matchs.css";

// Exemple de données statiques (à remplacer plus tard par des données dynamiques)
const matchs = [
  {
    id: 1,
    date: "2025-07-20",
    lieu: "Stade GSB",
    equipeAdverse: "Rival FC",
    score: "2-1",
    statut: "terminé",
    buteurs: ["Ali Ben Youssef", "Yassine Haddad"],
    medias: [
      {
        id: 1,
        type: "photo",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=400&h=250",
        description: "Victoire de GSB FC",
      },
    ],
  },
  {
    id: 2,
    date: "2025-07-27",
    lieu: "Stade City",
    equipeAdverse: "City FC",
    score: "",
    statut: "à venir",
    buteurs: [],
    medias: [],
  },
];

function MatchDetail() {
  const { id } = useParams();
  const match = matchs.find(m => m.id === parseInt(id));

  if (!match) {
    return (
      <div className="matchs-layout">
        <Sidebar />
        <main className="matchs-main">
          <h2>Match introuvable</h2>
          <Link to="/matchs" className="back-link">← Retour aux matchs</Link>
        </main>
        <TrendingNews />
      </div>
    );
  }

  return (
    <div className="matchs-layout">
      <Sidebar />
      <main className="matchs-main">
        <Link to="/matchs" className="back-link">← Retour aux matchs</Link>
        <div className="match-detail-card">
          <h2>
            GSB FC vs {match.equipeAdverse}
          </h2>
          <p><strong>Date :</strong> {new Date(match.date).toLocaleDateString()}</p>
          <p><strong>Lieu :</strong> {match.lieu}</p>
          <p><strong>Statut :</strong> {match.statut}</p>
          <p><strong>Score :</strong> {match.score || "À venir"}</p>
          {match.buteurs.length > 0 && (
            <div>
              <strong>Buteurs :</strong>
              <ul>
                {match.buteurs.map((buteur, idx) => (
                  <li key={idx}>{buteur}</li>
                ))}
              </ul>
            </div>
          )}
          {match.medias.length > 0 && (
            <div className="match-medias">
              <h3>Médias</h3>
              <div className="media-list">
                {match.medias.map(media => (
                  <div key={media.id} className="media-card">
                    <img src={media.url} alt={media.description} />
                    <div>{media.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <TrendingNews />
    </div>
  );
}

export default MatchDetail;