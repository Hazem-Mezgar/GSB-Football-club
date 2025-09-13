import React, { useState, useEffect, useRef } from 'react';
import '../styles/ClubIdentitySection.css';
const ClubIdentitySection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);
  const sectionRef = useRef(null);

  // Quand le composant s'affiche à l'écran (au début)
useEffect(() => {
  // On crée un observateur pour regarder si un élément est visible à l'écran
  const observer = new IntersectionObserver(
    ([entry]) => {
      // Si l’élément est bien visible
      if (entry.isIntersecting) {
        // On dit que l'élément est maintenant visible
        setIsVisible(true);
      }
    },
    {
      // On considère l’élément visible quand 10% est affiché
      threshold: 0.1
    }
  );

  // Si l’élément existe (il est bien chargé)
  if (sectionRef.current) {
    // On commence à l’observer (surveiller sa visibilité)
    observer.observe(sectionRef.current);
  }

  // Quand le composant disparaît, on arrête l’observateur
  return () => observer.disconnect();
}, []); // Ce code s’exécute une seule fois au début

// Quand l’élément devient visible
useEffect(() => {
  // Si l’élément est visible
  if (isVisible) {
    // On attend 3,5 secondes
    const timer = setTimeout(() => {
      // Ensuite, on dit que le "texte tapé" est terminé
      setTypingComplete(true);
    }, 3500); // 3.5 secondes = 3500 millisecondes

    // Si on quitte avant la fin des 3.5s, on annule le timer
    return () => clearTimeout(timer);
  }
}, [isVisible]); // Ce code s'exécute à chaque fois que isVisible change


  // Inline styles with CSS variables
  const styles = {
    clubIdentity: {
      background: 'linear-gradient(135deg, var(--gray) 0%, var(--light-gray) 100%)',
      borderRadius: 'var(--radius-xl)',
      padding: 'var(--space-xl)',
      margin: '0 auto',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      position: 'relative',
      overflow: 'hidden',
    },

    shimmerOverlay: {
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(229, 9, 20, 0.1), transparent)',
      animation: isVisible ? 'shimmer 3s infinite' : 'none',
      zIndex: 0,
    },

    contentWrapper: {
      position: 'relative',
      zIndex: 1,
    },

    heroLogo: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-lg)',
      marginBottom: 'var(--space-xl)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
      transition: 'all 1s ease-out 0.2s',
    },

    logoContainer: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-md)',
    },

    logoImage: {
      width: '80px',
      height: '80px',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-primary)',
      transition: 'var(--transition)',
      transform: isVisible ? 'scale(1)' : 'scale(0.8)',
      cursor: 'pointer',
    },

    clubTitle: {
      fontSize: '3rem',
      fontWeight: '800',
      margin: 0,
      background: 'linear-gradient(45deg, var(--white), var(--primary-light))',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
      transition: 'all 1.5s ease-out 0.8s',
      cursor: 'pointer',
    },

    heroSlogan: {
      fontStyle: 'italic',
      color: 'var(--primary)',
      fontSize: '1.3rem',
      marginBottom: 'var(--space-xl)',
      fontWeight: '500',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 1s ease-out 1.2s',
      position: 'relative',
    },


    clubDescription: {
      fontSize: '1.1rem',
      lineHeight: '1.8',
      marginBottom: 'var(--space-xl)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 1s ease-out 1.8s',
      color: 'white',
    },

    highlightYear: {
      background: 'linear-gradient(45deg, var(--primary), var(--primary-light))',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      fontWeight: 'bold',
      fontSize: '1.2em',
      position: 'relative',
    },

    videoContainer: {
      marginTop: 'var(--space-xl)',
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-lg)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
      transition: 'all 1s ease-out 2.2s',
    },

    clubVideo: {
      width: '100%',
      maxHeight: '400px',
      objectFit: 'cover',
      transition: 'var(--transition)',
      filter: 'brightness(0.9) contrast(1.1)',
    },

    videoOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
      padding: 'var(--space-xl)',
      color: 'var(--white)',
    },

    videoDescription: {
      marginTop: 'var(--space-lg)',
      fontSize: '1rem',
      color: 'var(--text-secondary)',
      textAlign: 'center',
      opacity: isVisible ? 1 : 0,
      transition: 'all 1s ease-out 2.8s',
    },

    particles: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      zIndex: 0,
    },

    particle: {
      position: 'absolute',
      width: '4px',
      height: '4px',
      background: 'var(--primary)',
      borderRadius: '50%',
      opacity: 0.3,
      animation: isVisible ? 'float 6s infinite linear' : 'none',
    },
  };

  const handleLogoClick = () => {
    const logo = document.querySelector('.logo-click-animation');
    if (logo) {
      logo.style.animation = 'logoScale 0.6s ease-out';
      setTimeout(() => {
        logo.style.animation = '';
      }, 600);
    }
  };

  const handleTitleHover = (e) => {
    e.target.style.textShadow = '0 0 10px var(--primary), 0 0 20px var(--primary), 0 0 30px var(--primary)';
  };

  const handleTitleLeave = (e) => {
    e.target.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.3)';
  };

  const handleVideoHover = (e) => {
    e.target.style.filter = 'brightness(1) contrast(1.2)';
    e.target.style.transform = 'scale(1.02)';
  };

  const handleVideoLeave = (e) => {
    e.target.style.filter = 'brightness(0.9) contrast(1.1)';
    e.target.style.transform = 'scale(1)';
  };

  return (
    <>
      

      <section 
        className="club-identity home-section" 
        ref={sectionRef}
        style={styles.clubIdentity}
      >
        {/* Shimmer Effect */}
        <div style={styles.shimmerOverlay}></div>

        {/* Floating Particles */}
        <div style={styles.particles}>
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.particle,
                left: `${(i + 1) * 20}%`,
                animationDelay: `${-i - 1}s`
              }}
            ></div>
          ))}
        </div>

        <div style={styles.contentWrapper}>
          {/* Logo et Nom du Club */}
          <div 
            className="hero-logo hero-logo-responsive"
            style={styles.heroLogo}
          >
            <div style={styles.logoContainer}>
              <img
                src="src/assets/images/gsb_logo_png.png"
                alt="Logo GSB FC"
                className="logo-click-animation logo-image-responsive"
                style={styles.logoImage}
                onClick={handleLogoClick}
              />
            </div>
            <h1 
              className="club-title-responsive"
              style={styles.clubTitle}
              onMouseEnter={handleTitleHover}
              onMouseLeave={handleTitleLeave}
            >
              GSB Football Club
            </h1>
          </div>

          {/* Slogan avec effet de frappe */}
          <p className="hero-slogan-responsive" style={styles.heroSlogan}>
            <span>
              "Un club, une passion, une famille."
            </span>
          </p>

          {/* Description avec animations */}
          <p style={styles.clubDescription}>
            Fondé en <span style={styles.highlightYear}>1997</span>, le GSB FC est bien plus qu'un club. C'est une communauté où
            l'effort, le respect et la passion du jeu se rencontrent. Nous représentons
            la ville de Bekalta avec fierté sur chaque terrain foulé.
          </p>

          {/* Vidéo avec effets modernes */}
          <div 
            className="video-container-hover"
            style={styles.videoContainer}
          >
            <video
              style={styles.clubVideo}
              autoPlay
              muted
              loop
              onMouseEnter={handleVideoHover}
              onMouseLeave={handleVideoLeave}
            >
              <source src="src/assets/images/GSB_vid.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la vidéo.
            </video>
            <div style={styles.videoOverlay}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary)' }}>
                L'esprit GSB FC
              </h3>
            </div>
          </div>
          
          <p style={styles.videoDescription}>
            Plongez dans l'univers du GSB FC avec cette vidéo immersive qui retrace notre passion, notre histoire et notre ambition.
          </p>
        </div>
      </section>
    </>
  );
};

export default ClubIdentitySection;