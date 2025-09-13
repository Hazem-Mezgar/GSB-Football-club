import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/joueurs.css";

function JoueurCard({ joueur }) {
  const navigate = useNavigate();

  return (
    <div
      className="joueur-card"
      style={{ cursor: "pointer" }}
      onClick={() => navigate(`/joueur/${joueur.id}`)}
    >
      <img src={joueur.photo} alt={joueur.nom} className="joueur-photo" />
      <div className="joueur-info">
        <h3>{joueur.nom}</h3>
        <p>Poste : {joueur.poste}</p>
        <p>Numéro : {joueur.numero}</p>
      </div>
    </div>
  );
}

export default JoueurCard;