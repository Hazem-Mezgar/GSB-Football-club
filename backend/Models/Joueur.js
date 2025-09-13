const mongoose = require('mongoose');

const joueurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  poste: { type: String, required: true },
  numero: { type: Number, required: true },
  photo: { type: String }
});

module.exports = mongoose.model('Joueur', joueurSchema);