const db = require('../Database/Database');
const Galerie = db.Galerie;

class GalerieService {
  static async getAllGalerie() {
    return Galerie.find().sort({ createdAt: -1 });
  }

  static async addGalerie(galerieData) {
    const galerie = new Galerie(galerieData);
    return galerie.save();
  }

  static async getGalerieById(id) {
    return Galerie.findById(id);
  }

  static async deleteGalerie(id) {
    return Galerie.findByIdAndDelete(id);
  }
}

module.exports = GalerieService;