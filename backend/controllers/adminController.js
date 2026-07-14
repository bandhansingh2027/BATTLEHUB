const User = require('../models/User');
const Team = require('../models/Team');
const Tournament = require('../models/Tournament');

// @desc    Get all users for Admin
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    return res.json({ success: true, count: users.length, users });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all teams for Admin
// @route   GET /api/admin/teams
// @access  Private/Admin
exports.getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find({})
      .populate('creator', 'name email')
      .populate('members', 'name email')
      .sort({ createdAt: -1 });
    return res.json({ success: true, count: teams.length, teams });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all tournaments for Admin
// @route   GET /api/admin/tournaments
// @access  Private/Admin
exports.getAllTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.find({})
      .populate('registeredTeams', 'teamName teamLogoUrl')
      .sort({ createdAt: -1 });
    return res.json({ success: true, count: tournaments.length, tournaments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Do not allow deleting self
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own admin account' });
    }

    // Delete user
    await User.findByIdAndDelete(req.params.id);

    // Clean up references:
    // 1. If user is a team creator, delete team or transfer ownership. Let's delete the team for simplicity.
    const team = await Team.findOne({ creator: req.params.id });
    if (team) {
      // Pull this team from tournaments
      await Tournament.updateMany(
        { registeredTeams: team._id },
        { $pull: { registeredTeams: team._id } }
      );
      await Team.findByIdAndDelete(team._id);
    } else {
      // If user is just a member in other teams, pull them from the members array
      await Team.updateMany(
        { members: req.params.id },
        { $pull: { members: req.params.id } }
      );
    }

    return res.json({ success: true, message: 'User and their associated teams deleted' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
