const express = require('express');
const router = express.Router();
const JoueurController = require('../Controllers/JoueurController');

router.get('/joueurs', JoueurController.getJoueurs);
router.get('/joueurs/:id', JoueurController.getJoueurById);
router.post('/joueurs', JoueurController.upload.single("photo"),JoueurController.addJoueur);
router.put('/joueurs/:id',JoueurController.upload.single('photo'), JoueurController.updateJoueur);
router.delete('/joueurs/:id', JoueurController.deleteJoueur);


module.exports = router;