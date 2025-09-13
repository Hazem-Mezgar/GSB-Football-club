const MatchService = require('../Services/MatchService');

exports.getMatches = async (req, res) => {
  try {
    const matches = await MatchService.getAllMatches();
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMatchById = async (req, res) => {
  try {
    const match = await MatchService.getMatchById(req.params.id);
    if (!match) return res.status(404).json({ error: 'Match not found' });
    res.json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMatch = async (req, res) => {
  try {
    const matchData = {
      date: req.body.date,
      location: req.body.location,
      opposingTeam: req.body.opposingTeam,
      score: req.body.score,
      goalScorers: req.body.goalScorers,
      status: req.body.status
    };
    const match = await MatchService.createMatch(matchData);
    res.status(201).json(match);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateMatch = async (req, res) => {
  try {
    const matchData = {
      date: req.body.date,
      location: req.body.location,
      opposingTeam: req.body.opposingTeam,
      score: req.body.score,
      goalScorers: req.body.goalScorers,
      status: req.body.status
    };
    const match = await MatchService.updateMatch(req.params.id, matchData);
    if (!match) return res.status(404).json({ error: 'Match not found' });
    res.json(match);
  } catch (err) {
    res.status(400).json({ Aerror: err.message });
  }
};

exports.deleteMatch = async (req, res) => {
  try {
    const match = await MatchService.deleteMatch(req.params.id);
    if (!match) return res.status(404).json({ error: 'Match not found' });
    res.json({ message: 'Match deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};