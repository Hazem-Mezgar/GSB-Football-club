import React from "react";
import "../styles/footer.css";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdPhone } from "react-icons/md";

// Importez vos logos avec des chemins relatifs
import RealMadridLogo from "../assets/images/arsenal.png";
import BarcelonaLogo from "../assets/images/ess.png";
import PSGLogo from "../assets/images/psg.png";
import PremierLeagueLogo from "../assets/images/tun.png";
import GSBLogo from "../assets/images/gsb_logo_png.png";

function Footer() {
  return (
    <footer className="football-footer">
      <div className="footer-top">
        <div className="footer-clubs">
          <h3>Clubs Partenaires</h3>
          <div className="club-logos">
            <img src={RealMadridLogo} alt="Real Madrid" className="club-logo" />
            <img src={BarcelonaLogo} alt="FC Barcelone" className="club-logo" />
            <img src={PSGLogo} alt="Paris Saint-Germain" className="club-logo" />
            <img src={PremierLeagueLogo} alt="Premier League" className="club-logo" />
          </div>
        </div>

        <div className="footer-links">
          <div className="links-column">
            <h3>Le Club</h3>
            <a href="/histoire">Histoire</a>
            <a href="/stade">Le Stade</a>
            <a href="/direction">Direction</a>
            <a href="/partenaires">Partenaires</a>
          </div>

          <div className="links-column">
            <h3>Compétitions</h3>
            <a href="/equipe-premiere">Équipe Première</a>
            <a href="/reserves">Réserves</a>
            <a href="/jeunes">Centre de Formation</a>
            <a href="/calendrier">Calendrier</a>
          </div>

          <div className="links-column">
            <h3>Services</h3>
            <a href="/boutique">Boutique</a>
            <a href="/billetterie">Billetterie</a>
            <a href="/hospitality">Hospitality</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>

      <div className="footer-middle">
        <div className="footer-brand">
          <img src={GSBLogo} alt="GSB Football Club" className="footer-main-logo" />
          <div className="footer-info">
            <h2>GSB Football Club</h2>
            <p>Le football avec élégance depuis 1920</p>
          </div>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <IoMdMail className="contact-icon" />
            <a href="mailto:contact@gsbfc.com">contactGsb@gmail.com</a>
          </div>
          <div className="contact-item">
            <MdPhone className="contact-icon" />
            <span>+21650253888</span>
          </div>
        </div>

        <div className="footer-social">
          <a href="https://www.facebook.com/profile.php?id=100057266358090" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebook className="social-icon" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter className="social-icon" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram className="social-icon" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <FaYoutube className="social-icon" />
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <FaTiktok className="social-icon" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="legal-links">
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/cgv">CGV</a>
          <a href="/confidentialite">Politique de confidentialité</a>
          <a href="/cookies">Gestion des cookies</a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} GSB Football Club. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;