const multer = require('multer');
const GalerieService = require('../Services/GalerieService');

// Image and video upload config using multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'Uploads');
  },
  filename: (req, file, cb) => {
    const fileName = `${Date.now()}_${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, fileName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'video/mp4', 'video/webm'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, MP4, and WebM files are allowed'), false);
  }
};

exports.upload = multer({ storage, fileFilter });

// Get all gallery items
exports.getGalerie = async (req, res) => {
  try {
    const galerie = await GalerieService.getAllGalerie();
    res.json(galerie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a new gallery item with image or video
exports.addGalerie = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image or video is required' });
    }
    const mediaType = req.file.mimetype.startsWith('image') ? 'image' : 'video';
    const galerieData = {
      description: req.body.description || '',
      media: `Uploads/${req.file.filename}`,
      mediaType
    };

    const galerie = await GalerieService.addGalerie(galerieData);
    res.status(201).json(galerie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a gallery item
exports.deleteGalerie = async (req, res) => {
  try {
    const galerie = await GalerieService.deleteGalerie(req.params.id);
    if (!galerie) return res.status(404).json({ error: 'Gallery item not found' });
    res.json({ message: 'Gallery item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};