const express = require('express');
const router = express.Router();
const GalerieController = require('../Controllers/GalerieController');

router.get('/galerie', GalerieController.getGalerie);
router.post('/galerie', GalerieController.upload.single('media'), GalerieController.addGalerie);
router.delete('/galerie/:id', GalerieController.deleteGalerie);

module.exports = router;