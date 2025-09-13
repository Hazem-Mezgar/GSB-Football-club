/*const router = require('express').Router();
const AuthController = require('../Controllers/AuthController');
const authMiddleware = require('../Middlewares/auth');

router.post('/auth/signup', AuthController.signup);
router.post('/auth/signin', AuthController.signin);
router.post('/auth/logout', AuthController.logout);
router.get('/auth/check', AuthController.checkAuth);

module.exports = (app) => {
  app.use('/', router);
};*/
const joueurRoutes = require('./joueurRoutes');
const newsRoutes = require('./newsRoutes');
const galerieRoutes = require('./galerieRoutes');
const classementRoutes = require('./classementRoutes');
const matchRoutes = require('./matchRoutes');
const messageRoutes = require('./messageRoutes');
const adminRoutes = require('./adminRoutes'); 

module.exports = (app) => {
  app.use('/api', joueurRoutes);
  app.use('/api', newsRoutes);
  app.use('/api', galerieRoutes);
  app.use('/api', classementRoutes);
  app.use('/api', matchRoutes);
  app.use('/api/messages', messageRoutes);
  app.use('/api', adminRoutes);
};