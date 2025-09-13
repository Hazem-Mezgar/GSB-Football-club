// On importe React et les hooks pour gérer l'état et les effets
import React, { useState, useEffect } from "react";

// On importe des icônes depuis la bibliothèque lucide-react
import { ArrowLeft, Trophy, Medal, Award } from "lucide-react";

// On importe le fichier CSS pour le style du classement
import "../styles/classement.css";

// Début du composant Classement
function Classement() {
  // État qui contient les équipes classées
  const [classement, setClassement] = useState([]);
  // État pour gérer les erreurs
  const [error, setError] = useState(null);
  // État pour savoir si les données sont en train de se charger
  const [loading, setLoading] = useState(true);

  // useEffect s’exécute au chargement de la page pour récupérer les données
  useEffect(() => {
    setLoading(true); // On indique qu’on commence à charger

    // On récupère les données depuis l’API locale
    fetch("http://localhost:5000/api/classement")
      .then(res => {
        // Si la réponse est mauvaise, on lance une erreur
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json(); // Sinon on transforme la réponse en JSON
      })
      .then(data => {
        // On met les données dans le state classement
        setClassement(data);
        setError(null); // Pas d’erreur
      })
      .catch(err => {
        // S’il y a une erreur, on l’affiche
        console.error('Error fetching classement:', err);
        setError('Erreur lors du chargement du classement : ' + err.message);
      })
      .finally(() => setLoading(false)); // On indique que le chargement est terminé
  }, []); // Ce useEffect ne s’exécute qu’une fois (au début)

  // Fonction pour afficher une icône selon le classement de l'équipe
  const getRankIcon = (index) => {
    if (index === 0) return <Trophy className="rank-icon gold" />;    // 1ère place
    if (index === 1) return <Medal className="rank-icon silver" />;   // 2e place
    if (index === 2) return <Award className="rank-icon bronze" />;   // 3e place
    return null; // Pas d’icône pour les autres
  };

  // Ce que le composant affiche à l’écran
  return (
    <div className="classement-container"> {/* Conteneur principal */}
      <div className="classement-content"> {/* Contenu principal */}

        {/* En-tête avec bouton retour */}
        <div className="header">
          <button 
            onClick={() => window.history.back()} // Revenir en arrière
            className="back-button"
          >
            <ArrowLeft className="back-icon" />
            <span>Retour</span>
          </button>
        </div>

        {/* Titre principal */}
        <div className="title-section">
          <h1 className="main-title">Classement</h1>
          <div className="title-underline"></div> {/* Ligne en dessous du titre */}
        </div>

        {/* Contenu principal de la page */}
        <div className="main-content">

          {/* Message d’erreur s’il y a une erreur */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* Affichage pendant le chargement */}
          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <span className="loading-text">Chargement...</span>
            </div>
          )}

          {/* Si pas d’erreur, pas de chargement et pas d'équipes */}
          {!loading && classement.length === 0 && !error && (
            <div className="empty-state">
              <Trophy className="empty-icon" />
              <p>Aucun classement disponible.</p>
            </div>
          )}

          {/* Si on a des données de classement à afficher */}
          {!loading && classement.length > 0 && (
            <div className="table-container">
              
              {/* En-tête du tableau */}
              <div className="table-header">
                <div className="header-cell rank-col">Rang</div>
                <div className="header-cell team-col">Équipe</div>
                <div className="header-cell">MJ</div> {/* Matchs joués */}
                <div className="header-cell">V</div> {/* Victoires */}
                <div className="header-cell">N</div> {/* Nuls */}
                <div className="header-cell">D</div> {/* Défaites */}
                <div className="header-cell points-col">Points</div>
              </div>

              {/* Corps du tableau */}
              <div className="table-body">
                {classement.map((team, idx) => (
                  <div 
                    key={team._id} 
                    className={`table-row ${idx < 3 ? 'podium-row' : ''} ${idx === 0 ? 'leader' : ''}`}
                    style={{ animationDelay: `${idx * 0.1}s` }} // Animation décalée
                  >
                    {/* Rang + icône */}
                    <div className="cell rank-cell">
                      <div className="rank-content">
                        {getRankIcon(idx)} {/* Affiche une icône si top 3 */}
                        <span className="rank-number">{idx + 1}</span>
                      </div>
                    </div>

                    {/* Nom de l’équipe */}
                    <div className="cell team-cell">
                      <span className="team-name">{team.equipe}</span>
                    </div>

                    {/* Matchs joués */}
                    <div className="cell">
                      <div className="stat-badge">{team.matchsJoues}</div>
                    </div>

                    {/* Victoires */}
                    <div className="cell">
                      <div className="stat-badge victories">{team.victoires}</div>
                    </div>

                    {/* Matchs nuls */}
                    <div className="cell">
                      <div className="stat-badge draws">{team.nuls}</div>
                    </div>

                    {/* Défaites */}
                    <div className="cell">
                      <div className="stat-badge defeats">{team.defaites}</div>
                    </div>

                    {/* Points total */}
                    <div className="cell points-cell">
                      <span className="points-value">{team.points}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// On exporte le composant pour l’utiliser ailleurs
export default Classement;
