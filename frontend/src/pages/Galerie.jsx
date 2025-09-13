// On importe React et les hooks useState et useEffect pour gérer l’état et les effets
import React, { useState, useEffect } from "react";

// On importe plusieurs icônes de la bibliothèque lucide-react
import { ArrowLeft, Image, Video, Play, Download, Eye } from "lucide-react";

// On importe le fichier CSS pour le style de la galerie
import "../styles/galerie.css";

// Début du composant Galerie
function Galerie() {
  // État pour stocker la liste des médias (images et vidéos)
  const [galerie, setGalerie] = useState([]);

  // État pour gérer l’affichage du chargement
  const [loading, setLoading] = useState(false);

  // État pour stocker les erreurs lors du chargement des données
  const [error, setError] = useState(null);

  // État pour garder en mémoire le média sélectionné (image ou vidéo) pour la lightbox
  const [selectedMedia, setSelectedMedia] = useState(null);

  // État pour stocker le filtre actif (tout, image, ou vidéo)
  const [filter, setFilter] = useState('all');

  // useEffect qui se lance une fois au chargement pour récupérer les médias
  useEffect(() => {
    setLoading(true); // On active le chargement

    // On appelle l’API pour récupérer la galerie
    fetch("http://localhost:5000/api/galerie")
      .then(res => {
        // Si la réponse n’est pas OK, on lance une erreur
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json(); // Sinon on transforme la réponse en JSON
      })
      .then(data => {
        setGalerie(data); // On met les données dans le state galerie
        setError(null);   // Pas d’erreur
      })
      .catch(err => {
        // En cas d’erreur on affiche un message dans la console et dans l’interface
        console.error('Error fetching galerie:', err);
        setError('Erreur lors du chargement de la galerie : ' + err.message);
      })
      .finally(() => setLoading(false)); // On désactive le chargement à la fin
  }, []); // Le tableau vide signifie que cet effet s’exécute une seule fois

  // On filtre la galerie en fonction du filtre choisi (all, image ou video)
  const filteredGalerie = galerie.filter(media => {
    if (filter === 'all') return true; // Affiche tout
    return media.mediaType === filter;  // Sinon filtre par type média
  });

  // Fonction pour ouvrir la lightbox sur un média sélectionné
  const openLightbox = (media) => {
    setSelectedMedia(media);
  };

  // Fonction pour fermer la lightbox
  const closeLightbox = () => {
    setSelectedMedia(null);
  };

  // Fonction pour calculer des stats : nombre d’images, vidéos, et total
  const getMediaStats = () => {
    const images = galerie.filter(m => m.mediaType === 'image').length;
    const videos = galerie.filter(m => m.mediaType === 'video').length;
    return { images, videos, total: galerie.length };
  };

  // On stocke les stats dans une variable pour affichage
  const stats = getMediaStats();

  // Ce que le composant affiche à l’écran
  return (
    <div className="galerie-container"> {/* Conteneur principal */}
      <div className="galerie-content"> {/* Contenu de la galerie */}

        {/* Header avec bouton retour */}
        <div className="header">
          <button 
            onClick={() => window.history.back()} // Bouton pour revenir en arrière
            className="back-button"
          >
            <ArrowLeft className="back-icon" />
            <span>Retour</span>
          </button>
        </div>

        {/* Section titre avec underline et statistiques */}
        <div className="title-section">
          <h1 className="main-title">Galerie du Club</h1>
          <div className="title-underline"></div>
          
          {/* Affichage des statistiques */}
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-number">{stats.total}</span> {/* Total médias */}
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
              <Image className="stat-icon" /> {/* Icône image */}
              <span className="stat-number">{stats.images}</span> {/* Nombre photos */}
              <span className="stat-label">Photos</span>
            </div>
            <div className="stat-item">
              <Video className="stat-icon" /> {/* Icône vidéo */}
              <span className="stat-number">{stats.videos}</span> {/* Nombre vidéos */}
              <span className="stat-label">Vidéos</span>
            </div>
          </div>
        </div>

        {/* Boutons pour filtrer la galerie */}
        <div className="filter-container">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`} // Active si 'all'
            onClick={() => setFilter('all')} // Filtre tout
          >
            Tout
          </button>
          <button 
            className={`filter-btn ${filter === 'image' ? 'active' : ''}`} // Active si 'image'
            onClick={() => setFilter('image')} // Filtre images
          >
            <Image className="filter-icon" />
            Photos
          </button>
          <button 
            className={`filter-btn ${filter === 'video' ? 'active' : ''}`} // Active si 'video'
            onClick={() => setFilter('video')} // Filtre vidéos
          >
            <Video className="filter-icon" />
            Vidéos
          </button>
        </div>

        {/* Affichage d’un message d’erreur si erreur */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Affichage pendant le chargement */}
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <span className="loading-text">Chargement de la galerie...</span>
          </div>
        )}

        {/* Affichage quand il n’y a aucun média après filtrage */}
        {filteredGalerie.length === 0 && !loading && !error && (
          <div className="empty-state">
            <Image className="empty-icon" />
            <p>Aucun média trouvé.</p>
          </div>
        )}

        {/* Affichage de la grille de la galerie */}
        {filteredGalerie.length > 0 && (
          <div className="galerie-grid">
            {filteredGalerie.map((media, index) => (
              <div 
                className="galerie-item" 
                key={media._id} // Clé unique pour chaque média
                style={{ animationDelay: `${index * 0.1}s` }} // Animation décalée
              >
                <div className="media-container">
                  {/* Si c’est une image */}
                  {media.mediaType === "image" ? (
                    <>
                      <img
                        src={`http://localhost:5000/${media.media}`} // URL de l’image
                        alt={media.description || 'Galerie'} // Texte alternatif
                        loading="lazy" // Chargement différé
                      />
                      <div className="media-overlay">
                        <button 
                          className="overlay-btn"
                          onClick={() => openLightbox(media)} // Ouvre la lightbox
                        >
                          <Eye className="overlay-icon" />
                        </button>
                        <div className="media-type-badge">
                          <Image className="badge-icon" /> {/* Badge image */}
                        </div>
                      </div>
                    </>
                  ) : (
                    // Si c’est une vidéo
                    <>
                      <video preload="metadata">
                        <source src={`http://localhost:5000/${media.media}#t=1`} type="video/mp4" />
                      </video>
                      <div className="media-overlay">
                        <button 
                          className="overlay-btn play-btn"
                          onClick={() => openLightbox(media)} // Ouvre la lightbox
                        >
                          <Play className="overlay-icon" />
                        </button>
                        <div className="media-type-badge video-badge">
                          <Video className="badge-icon" /> {/* Badge vidéo */}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                
                {/* Description du média */}
                <div className="media-info">
                  <p className="media-description">
                    {media.description || 'Sans description'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox qui s’ouvre quand on clique sur un média */}
        {selectedMedia && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            {/* On empêche la fermeture si on clique dans la lightbox */}
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={closeLightbox}>
                ×
              </button>
              
              <div className="lightbox-media">
                {/* Si le média sélectionné est une image */}
                {selectedMedia.mediaType === "image" ? (
                  <img
                    src={`http://localhost:5000/${selectedMedia.media}`}
                    alt={selectedMedia.description || 'Galerie'}
                    className="lightbox-image"
                  />
                ) : (
                  // Si c’est une vidéo
                  <video controls className="lightbox-video">
                    <source src={`http://localhost:5000/${selectedMedia.media}`} type="video/mp4" />
                    Votre navigateur ne supporte pas la vidéo.
                  </video>
                )}
              </div>
              
              {/* Description sous la lightbox si elle existe */}
              {selectedMedia.description && (
                <div className="lightbox-description">
                  <p>{selectedMedia.description}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Export du composant pour pouvoir l’utiliser ailleurs
export default Galerie;
