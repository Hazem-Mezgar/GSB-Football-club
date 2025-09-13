const multer = require('multer');
const NewsService = require('../Services/NewsService');

// Image upload config using multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'Uploads');
  },
  filename: (req, file, cb) => {
    const fileName = `${Date.now()}_${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, fileName);
  },
});

exports.upload = multer({ storage });

// Get all news
exports.getNews = async (req, res) => {
  try {
    const news = await NewsService.getAllNews();
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single news item by ID
exports.getNewsById = async (req, res) => {
  try {
    const news = await NewsService.getNewsById(req.params.id);
    if (!news) return res.status(404).json({ error: 'News item not found' });
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a new news item with image
exports.addNews = async (req, res) => {
  try {
    const imagePath = req.file ? `Uploads/${req.file.filename}` : "";
    const newsData = {
      title: req.body.title,
      date: req.body.date ? new Date(req.body.date) : new Date(),
      image: imagePath || ""
    };

    const news = await NewsService.addNews(newsData);
    res.status(201).json(news);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update a news item
exports.updateNews = async (req, res) => {
  try {
    const imagePath = req.file ? `Uploads/${req.file.filename}` : undefined;
    const newsData = {
      title: req.body.title,
      date: req.body.date ? new Date(req.body.date) : undefined,
    };

    if (imagePath) {
      newsData.image = imagePath;
    }

    const news = await NewsService.updateNews(req.params.id, newsData);
    if (!news) return res.status(404).json({ error: 'News item not found' });
    res.json(news);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a news item
exports.deleteNews = async (req, res) => {
  try {
    const news = await NewsService.deleteNews(req.params.id);
    if (!news) return res.status(404).json({ error: 'News item not found' });
    res.json({ message: 'News item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};