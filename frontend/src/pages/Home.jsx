import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import TrendingNews from "../components/TrendingNews";
import Footer from "../components/Footer";
import "../styles/home.css";
import { format } from 'date-fns';
import ClubIdentitySection from '../components/ClubIdentitySection';

// Déclaration du composant principal Home
function Home() {

  // État local pour stocker les images de la galerie
  const [galerie, setGalerie] = useState([]);

  // État local pour stocker le classement des équipes
  const [classement, setClassement] = useState([]);

  // État local pour stocker les données des matchs
  const [matches, setMatches] = useState([]);

  // État local pour stocker les actualités (news)
  const [news, setNews] = useState([]); // Nouvel état pour les actualités

  // État local pour gérer l'indicateur de chargement
  const [loading, setLoading] = useState(false);

  // État local pour gérer les erreurs éventuelles
  const [error, setError] = useState(null);

  // Fetch gallery, classement, matches, and news on mount
  useEffect(() => {
    // Active le mode chargement
    setLoading(true);

    // Envoie 4 requêtes simultanées : galerie, classement, matchs et actualités
    Promise.all([
      fetch("http://localhost:5000/api/galerie"),
      fetch("http://localhost:5000/api/classement"),
      fetch("http://localhost:5000/api/matches"),
      fetch("http://localhost:5000/api/news") // Nouvelle API pour les actualités
    ])
      // Quand les 4 requêtes sont terminées, on vérifie que chaque réponse est OK
      .then(([galerieRes, classementRes, matchesRes, newsRes]) => {
        if (!galerieRes.ok) throw new Error(`HTTP error! Galerie Status: ${galerieRes.status}`);
        if (!classementRes.ok) throw new Error(`HTTP error! Classement Status: ${classementRes.status}`);
        if (!matchesRes.ok) throw new Error(`HTTP error! Matches Status: ${matchesRes.status}`);
        if (!newsRes.ok) throw new Error(`HTTP error! News Status: ${newsRes.status}`);

        // Si tout est bon, on transforme les réponses en JSON
        return Promise.all([galerieRes.json(), classementRes.json(), matchesRes.json(), newsRes.json()]);
      })
      .then(([galerieData, classementData, matchesData, newsData]) => {
        // Met à jour la galerie
        setGalerie(galerieData);

        // Met à jour le classement
        setClassement(classementData);

        // Met à jour les matchs
        setMatches(matchesData);

        // Met à jour les actualités
        setNews(newsData); // Chargement des actualités

        // Réinitialise l’erreur s’il y en avait une
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setError('Erreur lors du chargement des données : ' + err.message);
      })
      // Que ce soit en succès ou en erreur, on arrête le chargement
      .finally(() => setLoading(false));
    }, []); // [] = ne s'exécute qu'une seule fois au montage

  // Filtre les matchs pour ne garder que ceux à venir ou reportés
  const prochainsMatchs = matches.filter(m => m.status === 'upcoming' || m.status === 'postponed');
  // Filtre les matchs terminés, les trie par date décroissante et garde les 3 derniers
  const derniersResultats = matches
    .filter(m => m.status === 'completed')
    .sort((a, b) => new Date(b.date) - new Date(a.date)) // Tri du plus récent au plus ancien
    .slice(0, 3); // On garde seulement les 3 plus récents

  // Image paths based on status
  const getMatchImage = (status) => {
    switch (status) {
      case 'completed':
        return '/src/assets/images/Finished.png';
      case 'upcoming':
        return '/src/assets/images/Upcoming.png';
      case 'postponed':
        return '/src/assets/images/Postponed.png';
      default:
        return '/src/assets/images/match_default.JPG'; // Fallback image
    }
  };

  return (

    <div className="page-root">
      <div className="home-layout">
        <Sidebar />
        <main className="home-main">
          <ClubIdentitySection /><br />

          {/* Bannière principale */}
          <section className="home-banner">
            <div className="banner-image-container">
              <img
                src="src/assets/images/dd.jpg"
                alt="Bannière club"
                className="banner-img"
              />
              <div className="banner-overlay"></div>
              <div className="banner-text">
                <h1 className="slide-in">
                  L’Excellence de 2025
                </h1>
                <p className="fade-in">
                  Une saison légendaire : nos équipes Séniors, Juniors, Écoles et Féminines ont toutes décroché les titres majeurs.
                  GSB brille sur tous les terrains !
                </p>
              </div>
            </div>
          </section> <br />





          {/* Prochains matchs */}
          <section className="home-section">
            <h2>Prochains Matchs</h2>
            <div className="card-list">
              {prochainsMatchs.map(match => (
                <div className="match-card-home" key={match._id}>
                  <img src={getMatchImage(match.status)} alt={`${match.opposingTeam} - ${match.status}`} />
                  <div>
                    <div className="match-date">{format(new Date(match.date), 'd MMM yyyy')}</div>
                    <div className="match-vs"><strong>GSB FC</strong> vs <strong>{match.opposingTeam}</strong></div>
                    <div className="match-lieu">{match.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Derniers résultats */}
          <section className="home-section">
            <h2>Derniers Résultats</h2>
            <div className="card-list">
              {derniersResultats.map(match => (
                <div className="result-card-home" key={match._id}>
                  <img src={getMatchImage(match.status)} alt={`${match.opposingTeam} - ${match.status}`} />
                  <div>
                    <div className="match-date">{format(new Date(match.date), 'd MMM yyyy')}</div>
                    <div className="match-vs"><strong>GSB FC</strong> {match.score} <strong>{match.opposingTeam}</strong></div>
                    <div className="match-lieu">{match.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Actualités */}
          <section className="home-section">
            <h2>Dernières Actualités</h2>
            <div className="card-list">
              {news.map(actu => (
                <div className="news-card-home" key={actu._id}>
                  <img src={`http://localhost:5000/${actu.image}`} alt={actu.title} />
                  <div>
                    <div className="news-title">{actu.title}</div>
                    <div className="news-date">{format(new Date(actu.date), 'd MMM yyyy')}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Galerie/Médias récents */}
          <section className="home-section">
            <h2>Galerie / Médias récents</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {loading && <p>Chargement...</p>}
            {galerie.length === 0 && !loading && !error && <p>Aucun média trouvé.</p>}
            <div className="media-list-home">
              {galerie.map(media =>
                media.mediaType === "image" ? (
                  <img
                    key={media._id}
                    src={`http://localhost:5000/${media.media}`}
                    alt={media.description || 'Galerie'}
                    className="media-img-home"
                  />
                ) : (
                  <video
                    key={media._id}
                    controls
                    className="media-video-home"
                  >
                    <source src={`http://localhost:5000/${media.media}`} type="video/mp4" />
                    Votre navigateur ne supporte pas la vidéo.
                  </video>
                )
              )}
            </div>
          </section>

          {/* Classement rapide */}
          <section className="home-section">
            <h2>Classement rapide</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {loading && <p>Chargement...</p>}
            {classement.length === 0 && !loading && !error && <p>Aucun classement disponible.</p>}
            {classement.length > 0 && !loading && (
              <table className="mini-classement">
                <thead>
                  <tr>
                    <th>Équipe</th>
                    <th>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {classement.map((team, idx) => (
                    <tr key={team._id}>
                      <td>{team.equipe}</td>
                      <td>{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {/* Visualisation du Stade */}
          <section className="home-section">
            <h2>Visualisation du Stade</h2>
            <div className="stade-visual">
              <img
                src="src/assets/images/stade.jpg"
                alt="Stade GSB"
                className="stade-img"
              />
              <iframe
                title="Stade GSB"
                src="https://www.google.com/maps/embed?pb=!1m27!1m12!1m3!1d51896.96667285847!2d10.945246418755454!3d35.61390848761156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m12!3e0!4m5!1s0x13023d6407c0356d%3A0xdc3442b3f7d4b8c4!2sJX7P%2BHH8%20Stade%20de%20gazelle%20sportive%20bekalta%2C%20Bekalta%2C%20Tunisie!3m2!1d35.6139155!2d10.9864461!4m4!1s0x13023d6407c0356d%3A0xdc3442b3f7d4b8c4!3m2!1d35.6139155!2d10.9864461!5e0!3m2!1sfr!2sfr!4v1752146704952!5m2!1sfr!2sfr"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: "12px", marginTop: "16px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </section>
        </main>
        <TrendingNews />
      </div>
      <Footer />
    </div>
  );
}

export default Home;