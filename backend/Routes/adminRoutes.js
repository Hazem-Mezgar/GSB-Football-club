const express = require('express');
const router = express.Router();
const AuthController = require('../Controllers/AuthController');
const authMiddleware = require('../Middlewares/authMiddleware');

// ➕ S'inscrire (POST /api/admin/signup)
router.post('/admin/signup', AuthController.signup);

// 🔐 Se connecter (POST /api/admin/signin)
router.post('/admin/signin', AuthController.signin);

// 🚪 Se déconnecter (POST /api/admin/logout)
router.post('/admin/logout', authMiddleware, AuthController.logout);

// ✅ Vérifier s'il est connecté (GET /api/admin/check-auth)
router.get('/admin/check-auth', authMiddleware, AuthController.checkAuth);

module.exports = router;