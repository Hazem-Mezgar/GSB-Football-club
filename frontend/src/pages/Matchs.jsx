import React, { useState, useEffect } from 'react';
import { ChevronLeft, Calendar, MapPin, Trophy, Users, ArrowRight, Star, Clock } from 'lucide-react';
import "../styles/matchs.css";

const Matchs = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('upcoming');

  // Animation des particules
  const Particles = () => {
    const particles = Array.from({ length: 15 }, (_, i) => i);
    
    return (
      <div className="particles-container">
        {particles.map((particle) => (
          <div
            key={particle}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    );
  };

  // Effet typewriter
  const TypewriterText = ({ text, delay = 50 }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      if (currentIndex < text.length) {
        const timeout = setTimeout(() => {
          setDisplayText(prev => prev + text[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }, delay);
        return () => clearTimeout(timeout);
      }
    }, [currentIndex, text, delay]);

    return <span>{displayText}<span className="cursor">|</span></span>;
  };

  // Chargement des données depuis l'API MongoDB
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:5000/api/matches")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        // Adapter les données du backend MongoDB à la structure frontend
        const adaptedData = data.map(match => ({
          ...match,
          opponent: match.opposingTeam,
          venue: match.location,
          time: new Date(match.date).toLocaleTimeString('fr-FR', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }),
          scorers: match.goalScorers ? match.goalScorers.map(scorer => 
            `${scorer.player} ${scorer.time}'`
          ) : [],
          competition: 'Championnat' // Vous pouvez ajouter ce champ dans votre schema si nécessaire
        }));
        setMatches(adaptedData);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching matches:', err);
        setError('Erreur lors du chargement des matchs : ' + err.message);
        setMatches([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const upcomingMatches = matches.filter(m => m.status === 'upcoming' || m.status === 'postponed');
  const completedMatches = matches.filter(m => m.status === 'completed');

  const MatchCard = ({ match, isUpcoming }) => (
    <div className={`match-card ${isUpcoming ? 'upcoming' : 'completed'}`}>
      <div className="match-card-header">
        <span className="competition-badge">{match.competition}</span>
        <div className="match-date">
          <Calendar className="icon" />
          {new Date(match.date).toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'short',
            year: 'numeric'
          })} - {match.time}
        </div>
      </div>
      
      <div className="match-teams">
        <div className="team home">
          <div className="team-logo">GSB</div>
          <span className="team-name">GSB FC</span>
        </div>
        
        <div className="match-versus">
          {isUpcoming ? (
            <span className="vs">VS</span>
          ) : (
            <div className="score">{match.score}</div>
          )}
        </div>
        
        <div className="team away">
          <div className="team-logo">
            {match.opponent ? match.opponent.slice(0, 3).toUpperCase() : 'OPP'}
          </div>
          <span className="team-name">{match.opponent}</span>
        </div>
      </div>
      
      <div className="match-venue">
        <MapPin className="icon" />
        {match.venue}
      </div>
      
      {!isUpcoming && match.scorers && match.scorers.length > 0 && (
        <div className="match-scorers">
          <Trophy className="icon" />
          <div className="scorers-list">
            {match.scorers.map((scorer, index) => (
              <span key={index} className="scorer">{scorer}</span>
            ))}
          </div>
        </div>
      )}
      
      
    </div>
  );

  return (
    <div className="matchs-layout">
    
      
      <main className="matchs-main">
        <div className="gsb-matches-container">
          <Particles />
          
          {/* Bouton de retour */}
          <a href="/" className="back-button">
            <ChevronLeft className="icon" />
            Retour
          </a>
          
          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-overlay" />
            <div className="hero-content">
              <div className="hero-logo">
                <div className="logo-circle">
                  <span className="logo-text">GSB</span>
                </div>
              </div>
              
              <h1 className="hero-title">
                <TypewriterText text="MATCHS & RÉSULTATS" delay={80} />
              </h1>
              
              <p className="hero-subtitle fade-in">
                Suivez tous les matchs de votre équipe favorite
              </p>
              
              <div className="hero-stats">
                <div className="stat">
                  <Star className="stat-icon" />
                  <span className="stat-number">{completedMatches.length}</span>
                  <span className="stat-label">Matchs Joués</span>
                </div>
                <div className="stat">
                  <Trophy className="stat-icon" />
                  <span className="stat-number">{upcomingMatches.length}</span>
                  <span className="stat-label">À Venir</span>
                </div>
                <div className="stat">
                  <Users className="stat-icon" />
                  <span className="stat-number">50K</span>
                  <span className="stat-label">Supporters</span>
                </div>
              </div>
              
              <button className="cta-button">
                <span>Découvrir l'équipe</span>
                <ArrowRight className="icon" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="matches-navigation">
            <div className="nav-container">
              <button 
                className={`nav-tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                onClick={() => setActiveTab('upcoming')}
              >
                Prochains Matchs ({upcomingMatches.length})
              </button>
              <button 
                className={`nav-tab ${activeTab === 'results' ? 'active' : ''}`}
                onClick={() => setActiveTab('results')}
              >
                Derniers Résultats ({completedMatches.length})
              </button>
            </div>
          </div>

          {/* Matches Section */}
          <div className="matches-section">
            <div className="matches-container">
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}
              
              {loading ? (
                <div className="loading-container">
                  <div className="loading-spinner"></div>
                  <p>Chargement des matchs...</p>
                </div>
              ) : (
                <>
                  {activeTab === 'upcoming' && (
                    <div className="matches-grid">
                      {upcomingMatches.length > 0 ? (
                        upcomingMatches.map(match => (
                          <MatchCard key={match._id} match={match} isUpcoming={true} />
                        ))
                      ) : (
                        <div className="empty-state">
                          <Calendar className="empty-icon" />
                          <p>Aucun match à venir programmé</p>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {activeTab === 'results' && (
                    <div className="matches-grid">
                      {completedMatches.length > 0 ? (
                        completedMatches.map(match => (
                          <MatchCard key={match._id} match={match} isUpcoming={false} />
                        ))
                      ) : (
                        <div className="empty-state">
                          <Trophy className="empty-icon" />
                          <p>Aucun résultat disponible</p>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      
    
    </div>
  );
};

export default Matchs;