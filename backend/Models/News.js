const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now },
  image: { type: String }
});

module.exports = mongoose.model('News', newsSchema);