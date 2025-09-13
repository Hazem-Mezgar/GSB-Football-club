const mongoose = require('mongoose');

const classementSchema = new mongoose.Schema({
  equipe: { type: String, required: true },
  matchsJoues: { type: Number, required: true },
  victoires: { type: Number, required: true },
  nuls: { type: Number, required: true },
  defaites: { type: Number, required: true },
  points: { type: Number, required: true },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Classement', classementSchema);