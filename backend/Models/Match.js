const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  location: { type: String, required: true },
  opposingTeam: { type: String, required: true },
  score: { type: String, required: false }, // e.g., "2-1"
  goalScorers: [{ player: String, time: Number }], // Array of { player: "Name", time: minute }
  status: { type: String, enum: ['upcoming', 'completed', 'postponed'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);