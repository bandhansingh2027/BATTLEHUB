const Tournament = require('../models/Tournament');
const Team = require('../models/Team');

// @desc    Get all tournaments (with optional search)
// @route   GET /api/tournaments
// @access  Public
exports.getTournaments = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { gameName: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const tournaments = await Tournament.find(query)
      .populate({
        path: 'registeredTeams',
        select: 'teamName teamLogoUrl points wins matchesPlayed',
      })
      .sort({ tournamentDate: 1 });

    return res.json({ success: true, count: tournaments.length, tournaments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single tournament details
// @route   GET /api/tournaments/:id
// @access  Public
exports.getTournamentById = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id)
      .populate({
        path: 'registeredTeams',
        select: 'teamName teamLogoUrl points wins matchesPlayed creator',
        populate: {
          path: 'members',
          select: 'name email profilePicUrl',
        }
      });

    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found' });
    }

    return res.json({ success: true, tournament });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a tournament
// @route   POST /api/tournaments
// @access  Private/Admin
exports.createTournament = async (req, res) => {
  try {
    const { name, gameName, prizePool, tournamentDate, entryFee, description } = req.body;

    if (!name || !gameName || !prizePool || !tournamentDate || !description) {
      return res.status(400).json({ success: false, message: 'Please add all required fields' });
    }

    const tournament = await Tournament.create({
      name,
      gameName,
      prizePool,
      tournamentDate,
      entryFee: entryFee || 0,
      description,
    });

    return res.status(201).json({ success: true, tournament });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Edit a tournament
// @route   PUT /api/tournaments/:id
// @access  Private/Admin
exports.updateTournament = async (req, res) => {
  try {
    const { name, gameName, prizePool, tournamentDate, entryFee, description } = req.body;
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found' });
    }

    tournament.name = name || tournament.name;
    tournament.gameName = gameName || tournament.gameName;
    tournament.prizePool = prizePool || tournament.prizePool;
    tournament.tournamentDate = tournamentDate || tournament.tournamentDate;
    tournament.entryFee = entryFee !== undefined ? entryFee : tournament.entryFee;
    tournament.description = description || tournament.description;

    const updatedTournament = await tournament.save();
    return res.json({ success: true, tournament: updatedTournament });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a tournament
// @route   DELETE /api/tournaments/:id
// @access  Private/Admin
exports.deleteTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found' });
    }

    await Tournament.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Tournament deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Register a team for a tournament
// @route   POST /api/tournaments/:id/register
// @access  Private
exports.registerForTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found' });
    }

    // Find the team where this user is the creator (or a member)
    // To ensure authority, let's verify they are the creator of their team
    const team = await Team.findOne({ creator: req.user._id });

    if (!team) {
      return res.status(400).json({
        success: false,
        message: 'Only Team Creators can register their team. Please create a team first.',
      });
    }

    // Check if the team is already registered
    if (tournament.registeredTeams.includes(team._id)) {
      return res.status(400).json({ success: false, message: 'Your team is already registered for this tournament' });
    }

    tournament.registeredTeams.push(team._id);
    await tournament.save();

    const populatedTournament = await Tournament.findById(tournament._id)
      .populate('registeredTeams', 'teamName teamLogoUrl points wins matchesPlayed');

    return res.json({
      success: true,
      message: `Successfully registered team "${team.teamName}"`,
      tournament: populatedTournament,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get tournaments registered by user's team
// @route   GET /api/tournaments/my-registrations
// @access  Private
exports.getMyRegistrations = async (req, res) => {
  try {
    // Find the team(s) user belongs to
    const team = await Team.findOne({
      $or: [{ creator: req.user._id }, { members: req.user._id }],
    });

    if (!team) {
      return res.json({ success: true, tournaments: [] });
    }

    const tournaments = await Tournament.find({ registeredTeams: team._id })
      .populate({
        path: 'registeredTeams',
        select: 'teamName teamLogoUrl points wins matchesPlayed',
      });

    return res.json({ success: true, tournaments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
