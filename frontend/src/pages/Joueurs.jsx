import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/joueurs.css";
import Sidebar from "../components/Sidebar";
import TrendingNews from "../components/TrendingNews";

function Joueurs() {
  const [joueurs, setJoueurs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/joueurs")
      .then((res) => res.json())
      .then((data) => setJoueurs(data))
      .catch((err) => console.error(err));
  }, []);

  const postes = [
    { label: "Gardiens", value: "Gardien" },
    { label: "Défenseurs", value: "Défenseur" },
    { label: "Milieux", value: "Milieu" },
    { label: "Attaquants", value: "Attaquant" },
  ];

  return (
    <div className="joueurs-layout">
      <main className="joueurs-main">

        {/* 🔙 Bouton retour */}
        <button className="back-link" onClick={() => navigate(-1)}>
          ⬅ Retour
        </button>

        {/* 🧑‍🏫 Entraîneur statique */}
        <div className="entraineur-card">
          <img
            src="src/assets/images/entraineur.jpg"
            alt="Entraîneur"
            className="entraineur-photo"
          />
          <div className="entraineur-info">
            <h2>Yassine Amri</h2>
            <p>Coach principal de l'équipe</p>
          </div>
        </div>

        <h1>Équipe - Liste des Joueurs</h1>

        {/* 🧍‍♂️ Organisation par poste */}
        {postes.map((poste) => {
          const joueursPoste = joueurs.filter((j) => j.poste === poste.value);
          if (joueursPoste.length === 0) return null;
          return (
            <section key={poste.value} className="joueurs-section">
              <h2 className="poste-title">{poste.label}</h2>
              <div className="joueurs-list">
                {joueursPoste.map((joueur) => (
                  <div
                    key={joueur._id}
                    className="joueur-card"
                    onClick={() => navigate(`/joueurs/${joueur._id}`)}
                  >
                    {joueur.photo && (
                      <img
                        src={`http://localhost:5000/${joueur.photo.replace(/\\/g, "/")}`}
                        alt={joueur.nom}
                        className="joueur-photo"
                      />
                    )}
                    <div className="joueur-info">
                      <h3>
                        <span className="prenom">{joueur.prenom}</span>{" "}
                        <span className="nom">{joueur.nom}</span>
                      </h3>
                      <p className="poste">{joueur.poste}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}

export default Joueurs;
