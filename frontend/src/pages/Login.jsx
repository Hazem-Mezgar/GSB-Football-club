import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin, checkAuth } from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.email) return 'Email requis';
    if (!/\S+@\S+\.\S+/.test(formData.email)) return 'Email invalide';
    if (!formData.password) return 'Mot de passe requis';
    if (formData.password.length < 6) return 'Mot de passe trop court (min 6 caractères)';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await loginAdmin(formData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('admin', JSON.stringify(response.admin));

      const authResponse = await checkAuth();
      if (authResponse.isAuthenticated) {
        navigate('/admin');
      } else {
        throw new Error('Session non valide');
      }
    } catch (error) {
      setError(error.message || 'Erreur de connexion');
      setFormData({ email: '', password: '' });
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" 
         style={{
           background: `
             radial-gradient(circle at 10% 20%, rgba(220, 53, 69, 0.15) 0%, transparent 25%),
             radial-gradient(circle at 90% 80%, rgba(220, 53, 69, 0.15) 0%, transparent 25%),
             linear-gradient(135deg, #111111 0%, #000000 100%)
           `,
           position: 'relative',
           overflow: 'hidden'
         }}>
      
      {/* Effets de particules subtiles */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(255,255,255,0.02) 1px, transparent 1px),
          radial-gradient(circle at 80% 70%, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '30px 30px'
      }}></div>

      <div className="container py-5" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6 col-xl-4">
            <div className="card border-0 shadow-lg overflow-hidden" style={{
              borderRadius: '15px',
              backdropFilter: 'blur(8px)',
              backgroundColor: 'rgba(10, 10, 10, 0.85)',
              border: '1px solid rgba(220, 53, 69, 0.3)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
            }}>
              
              {/* En-tête avec effet de lumière */}
              <div className="card-header position-relative overflow-hidden p-0" style={{
                height: '140px',
                background: 'linear-gradient(90deg, rgba(180,40,50,0.9) 0%, rgba(220,53,69,0.9) 100%)'
              }}>
                <div className="position-absolute w-100 h-100" style={{
                  background: 'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 70%)'
                }}></div>
                <div className="position-relative z-index-1 d-flex flex-column align-items-center justify-content-center h-100 py-4">
                  <div style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '15px',
                    border: '2px solid rgba(255,255,255,0.1)'
                  }}>
                    <img 
                      src="src/assets/images/gsb_logo_png.png"
                      alt="GSB Football Club Logo" 
                      style={{ 
                        width: '70px',
                        height: '70px',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                      }} 
                    />
                  </div>
                  <h2 className="text-white fw-bold mb-0" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>GSB FC</h2>
                  <p className="text-white opacity-75 mb-0">ADMINISTRATION</p>
                </div>
              </div>
              
              {/* Corps du formulaire */}
              <div className="card-body p-4 p-md-5">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-4">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <div>{error}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label text-white-50 fw-bold">Email</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-dark text-danger">
                        <i className="bi bi-envelope-fill"></i>
                      </span>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control bg-dark text-white border-dark"
                        placeholder="admin@gsbfootball.com"
                        disabled={loading}
                        style={{ height: '45px' }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label text-white-50 fw-bold">Mot de passe</label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-dark text-danger">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control bg-dark text-white border-dark"
                        placeholder="••••••••"
                        disabled={loading}
                        style={{ height: '45px' }}
                      />
                    </div>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      type="submit"
                      className="btn btn-danger fw-bold py-2 text-uppercase position-relative overflow-hidden"
                      disabled={loading}
                      style={{
                        letterSpacing: '1px',
                        background: 'linear-gradient(to right, #dc3545, #c82333)',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(220, 53, 69, 0.4)',
                        transition: 'all 0.4s ease',
                        zIndex: 1
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(220, 53, 69, 0.6)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(220, 53, 69, 0.4)';
                      }}
                    >
                      <span className="position-relative" style={{ zIndex: 2 }}>
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            CONNEXION...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            SE CONNECTER
                          </>
                        )}
                      </span>
                      <span className="position-absolute top-0 left-0 w-100 h-100" style={{
                        background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0))',
                        transform: 'translateX(-100%)',
                        transition: 'transform 0.6s ease',
                        zIndex: 1
                      }}></span>
                    </button>
                  </div>
                </form>
              </div>
              
              {/* Pied de page */}
              <div className="card-footer bg-black text-center py-3 border-top border-dark">
                <small className="text-white-50">
                  © {new Date().getFullYear()} GSB Football Club • Tous droits réservés
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;