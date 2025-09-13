const express = require('express');
const router = express.Router();
const MatchController = require('../Controllers/MatchController');

router.get('/matches', MatchController.getMatches);
router.get('/matches/:id', MatchController.getMatchById);
router.post('/matches', MatchController.createMatch);
router.put('/matches/:id', MatchController.updateMatch);
router.delete('/matches/:id', MatchController.deleteMatch);

module.exports = router;