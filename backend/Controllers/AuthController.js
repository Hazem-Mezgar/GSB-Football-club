const AuthService = require('../Services/AuthService');

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const result = await AuthService.signup(name, email, password);
    res.status(201).json({
      success: true,
      message: result.message
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de l\'inscription'
    });
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.signin(email, password);
    
    res.status(200).json({
      success: true,
      message: result.message,
      admin: result.admin,
      token: result.token
    });
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: error.message || 'Email ou mot de passe incorrect'
    });
  }
};

exports.logout = async (req, res) => {
  try {
    // Since no blacklisting, logout is handled client-side by clearing token
    res.status(200).json({
      success: true,
      message: 'Déconnexion réussie.'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la déconnexion'
    });
  }
};

exports.checkAuth = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    const result = await AuthService.checkAuth(token);
    
    if (result.isAuthenticated) {
      res.status(200).json({
        success: true,
        isAuthenticated: true,
        userId: result.userId
      });
    } else {
      res.status(401).json({
        success: false,
        isAuthenticated: false
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification de l\'authentification'
    });
  }
};