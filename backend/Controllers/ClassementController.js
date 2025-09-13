const ClassementService = require('../Services/ClassementService');

exports.getClassement = async (req, res) => {
  try {
    const classement = await ClassementService.getAllClassement();
    res.json(classement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addClassement = async (req, res) => {
  try {
    const classementData = {
      equipe: req.body.equipe,
      matchsJoues: parseInt(req.body.matchsJoues),
      victoires: parseInt(req.body.victoires),
      nuls: parseInt(req.body.nuls),
      defaites: parseInt(req.body.defaites),
      points: parseInt(req.body.points),
    };
    const classement = await ClassementService.addClassement(classementData);
    res.status(201).json(classement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateClassement = async (req, res) => {
  try {
    const classementData = {
      equipe: req.body.equipe,
      matchsJoues: parseInt(req.body.matchsJoues),
      victoires: parseInt(req.body.victoires),
      nuls: parseInt(req.body.nuls),
      defaites: parseInt(req.body.defaites),
      points: parseInt(req.body.points),
    };
    const classement = await ClassementService.updateClassement(req.params.id, classementData);
    if (!classement) return res.status(404).json({ error: 'Team not found' });
    res.json(classement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteClassement = async (req, res) => {
  try {
    const classement = await ClassementService.deleteClassement(req.params.id);
    if (!classement) return res.status(404).json({ error: 'Team not found' });
    res.json({ message: 'Team deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};