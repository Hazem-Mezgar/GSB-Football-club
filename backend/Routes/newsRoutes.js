const express = require('express');
const router = express.Router();
const NewsController = require('../Controllers/NewsController');

router.get('/news', NewsController.getNews);
router.get('/news/:id', NewsController.getNewsById);
router.post('/news', NewsController.upload.single("image"), NewsController.addNews);
router.put('/news/:id', NewsController.upload.single('image'), NewsController.updateNews);
router.delete('/news/:id', NewsController.deleteNews);

module.exports = router;