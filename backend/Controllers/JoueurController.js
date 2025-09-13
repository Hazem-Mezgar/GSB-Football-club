const multer = require('multer');
const JoueurService = require('../Services/JoueurService');

// Image upload config using multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'Uploads'); // Folder where images are saved
  },
  filename: (req, file, cb) => {
    const fileName = `${Date.now()}_${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, fileName);
  },
});

exports.upload = multer({ storage });

// Get all players
exports.getJoueurs = async (req, res) => {
  try {
    const joueurs = await JoueurService.getAllJoueurs();
    res.json(joueurs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single player by ID
exports.getJoueurById = async (req, res) => {
  try {
    const joueur = await JoueurService.getJoueurById(req.params.id);
    if (!joueur) return res.status(404).json({ error: 'Joueur not found' });
    res.json(joueur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a new player with image
exports.addJoueur = async (req, res) => {
  try {
    const imagePath = req.file ? `Uploads/${req.file.filename}` : "";
    const joueurData = {
      ...req.body,
      photo: imagePath || ""
    };

    const joueur = await JoueurService.addJoueur(joueurData);
    res.status(201).json(joueur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update a player
exports.updateJoueur = async (req, res) => {
  try {
    const imagePath = req.file ? `uploads/${req.file.filename}` : undefined;

    const joueurData = {
      nom: req.body.nom,
      poste: req.body.poste,
      numero: req.body.numero,
    };

    // Ajouter le champ photo si une nouvelle image a été uploadée
    if (imagePath) {
      joueurData.photo = imagePath;
    }

    const joueur = await JoueurService.updateJoueur(req.params.id, joueurData);

    if (!joueur) return res.status(404).json({ error: 'Joueur not found' });
    res.json(joueur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a player
exports.deleteJoueur = async (req, res) => {
  try {
    const joueur = await JoueurService.deleteJoueur(req.params.id);
    if (!joueur) return res.status(404).json({ error: 'Joueur not found' });
    res.json({ message: 'Joueur deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
