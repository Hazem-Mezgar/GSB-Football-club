const express = require('express');
const router = express.Router();
const ClassementController = require('../Controllers/ClassementController');

router.get('/classement', ClassementController.getClassement);
router.post('/classement', ClassementController.addClassement);
router.put('/classement/:id', ClassementController.updateClassement);
router.delete('/classement/:id', ClassementController.deleteClassement);

module.exports = router;