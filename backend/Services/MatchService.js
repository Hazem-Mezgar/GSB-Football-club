const db = require('../Database/Database');
const Match = db.Match;

class MatchService {
  static async getAllMatches() {
    return Match.find().sort({ date: 1 }); // Sort by date ascending
  }

  static async getMatchById(id) {
    return Match.findById(id);
  }

  static async createMatch(matchData) {
    const match = new Match(matchData);
    return match.save();
  }

  static async updateMatch(id, matchData) {
    return Match.findByIdAndUpdate(id, matchData, { new: true, runValidators: true });
  }

  static async deleteMatch(id) {
    return Match.findByIdAndDelete(id);
  }
}

module.exports = MatchService;