import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Joueurs from './pages/Joueurs.jsx';
import { checkAuth, logoutAdmin } from './services/authService';
import JoueurDetail from './pages/JoueurDetail.jsx';
import Matchs from './pages/Matchs.jsx';
import MatchDetail from './pages/MatchDetail.jsx';
import Classement from './pages/Classement.jsx';
import Galerie from './pages/Galerie.jsx';
import Contact from './pages/Contact.jsx';
import FanZone from './pages/FanZone.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

const AppContent = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await checkAuth();
        setIsAuthenticated(response.isAuthenticated);
      } catch (error) {
        console.error('Erreur lors de la vérification d\'authentification:', error);
        setIsAuthenticated(false);
      }
    };
    verifyAuth();
  }, [location]);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/equipe' element={<Joueurs />} />
      <Route path='/joueurs/:id' element={<JoueurDetail />} />
      <Route path='/login' element={!isAuthenticated ? <Login /> : <Navigate to='/admin' />} />
      <Route path='/matchs' element={<Matchs />} />
      <Route path='/match/:id' element={<MatchDetail />} />
      <Route path='/galerie' element={<Galerie />} />
      <Route path='/classement' element={<Classement />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/fanzone' element={<FanZone />} />
      <Route
        path='/admin'
        element={
          isAuthenticated ? (
            <AdminPanel onLogout={handleLogout} />
          ) : (
            <Navigate to='/login' state={{ from: location }} />
          )
        }
      />
      <Route path='*' element={<Navigate to='/' />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;