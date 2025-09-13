const mongoose = require('mongoose');

const galerieSchema = new mongoose.Schema({
  description: { type: String, default: '' },
  media: { type: String, required: true }, // Path to image or video
  mediaType: { type: String, required: true, enum: ['image', 'video'] }, // Type of media
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Galerie', galerieSchema);