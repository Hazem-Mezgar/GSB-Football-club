import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  const location = useLocation();
  const { pathname } = location;

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="logo-container">
          <div className="logo">
            G<span className="logo-accent">S</span>B
          </div>
          <div className="logo-subtitle">Football Club</div>
        </div>

        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input className="search-input" type="text" placeholder="Rechercher..." />
        </div>

        <nav className="main-nav">
          <br />
          <ul>
            {[
              { path: "/", name: "Accueil", icon: "🏠" },
              { path: "/equipe", name: "Équipe", icon: "👥" },
              { path: "/matchs", name: "Matchs", icon: "⚽" },
              { path: "/classement", name: "Classement", icon: "📊" },
              { path: "/galerie", name: "Galerie", icon: "🖼️" },
              { path: "/contact", name: "Contact", icon: "✉️" },
              { path: "/fanzone", name: "Espace Fan", icon: "🎉" },
            ].map((item) => (
              <li key={item.path} className={pathname === item.path ? "active" : ""}>
                <Link to={item.path}>
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      
      </div>

     
    </aside>
  );
}

export default Sidebar;