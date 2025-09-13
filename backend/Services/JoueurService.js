// backend/Services/JoueurService.js

const db = require('../Database/Database');
const Joueur = db.Joueur;

class JoueurService {
  // Get all players
  static async getAllJoueurs() {
    return Joueur.find();
  }

  // Add a new player
  static async addJoueur(joueurData) {
    const joueur = new Joueur(joueurData);
    return joueur.save();
  }

  // Get a player by ID
  static async getJoueurById(id) {
    return Joueur.findById(id);
  }

  // Update a player
  static async updateJoueur(id, joueurData) {
    return Joueur.findByIdAndUpdate(id, joueurData, { new: true });
  }

  // Delete a player
  static async deleteJoueur(id) {
    return Joueur.findByIdAndDelete(id);
  }
}

module.exports = JoueurService;