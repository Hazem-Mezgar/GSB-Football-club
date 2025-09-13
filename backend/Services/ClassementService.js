const db = require('../Database/Database');
const Classement = db.Classement;

class ClassementService {
  static async getAllClassement() {
    return Classement.find().sort({ points: -1 });
  }

  static async addClassement(classementData) {
    const classement = new Classement(classementData);
    return classement.save();
  }

  static async updateClassement(id, classementData) {
    return Classement.findByIdAndUpdate(id, { ...classementData, updatedAt: Date.now() }, { new: true });
  }

  static async deleteClassement(id) {
    return Classement.findByIdAndDelete(id);
  }
}

module.exports = ClassementService;