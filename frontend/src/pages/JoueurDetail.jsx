import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TrendingNews from "../components/TrendingNews";
import "../styles/joueurs.css";

function JoueurDetail() {
  const { id } = useParams();
  const [joueur, setJoueur] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/joueurs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement du joueur");
        return res.json();
      })
      .then((data) => {
        setJoueur(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="joueurs-layout">
      <Sidebar />
      <main className="joueurs-main">
        <Link to="/equipe" className="back-link">← Retour à l'équipe</Link>
        {loading && <p>Chargement...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {joueur && (
          <div className="joueur-detail-card">
            {joueur.photo && (
              <img
                src={`http://localhost:5000/${joueur.photo.replace(/\\/g, "/")}`}
                alt={joueur.nom}
                className="joueur-photo-large"
              />
            )}
            <div className="joueur-detail-info">
              <h2>{joueur.nom}</h2>
              <p><strong>Poste :</strong> {joueur.poste}</p>
              <p><strong>Numéro :</strong> {joueur.numero}</p>
              {joueur.biographie && (
                <p><strong>Biographie :</strong> {joueur.biographie}</p>
              )}
              {joueur.statistiques && (
                <>
                  <h3>Statistiques</h3>
                  <ul>
                    {Object.entries(joueur.statistiques).map(([cle, valeur]) => (
                      <li key={cle}>{cle} : {valeur}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        )}
      </main>
      <TrendingNews />
    </div>
  );
}

export default JoueurDetail;