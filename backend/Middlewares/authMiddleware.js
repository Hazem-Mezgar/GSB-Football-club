const jwt = require('jsonwebtoken');
const { JWT_SECRET } = process.env;
const db = require('../Database/Database');

const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Aucun token fourni'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const admin = await db.Admin.findById(decoded.id).select('_id');
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }
    req.user = { id: admin._id };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token invalide ou expiré'
    });
  }
};

module.exports = authMiddleware;