const Team = require('../models/Team');
const User = require('../models/User');

// @desc    Create a team
// @route   POST /api/teams
// @access  Private
exports.createTeam = async (req, res) => {
  try {
    const { teamName, teamLogoUrl, memberEmails } = req.body;

    if (!teamName) {
      return res.status(400).json({ success: false, message: 'Please provide a team name' });
    }

    // Check if team name already exists
    const teamExists = await Team.findOne({ teamName });
    if (teamExists) {
      return res.status(400).json({ success: false, message: 'Team name already taken' });
    }

    // Check if user already created/owns a team
    const userTeam = await Team.findOne({ creator: req.user._id });
    if (userTeam) {
      return res.status(400).json({ success: false, message: 'You have already created a team. Delete it first to create a new one.' });
    }

    // Resolve member emails to User IDs
    const memberIds = [req.user._id]; // Creator is always the first member
    
    if (memberEmails && Array.isArray(memberEmails)) {
      for (const email of memberEmails) {
        if (email.trim() && email !== req.user.email) {
          const foundUser = await User.findOne({ email: email.trim() });
          if (foundUser && !memberIds.includes(foundUser._id)) {
            memberIds.push(foundUser._id);
          }
        }
      }
    }

    const team = await Team.create({
      teamName,
      teamLogoUrl: teamLogoUrl || undefined,
      creator: req.user._id,
      members: memberIds,
    });

    const populatedTeam = await Team.findById(team._id)
      .populate('creator', 'name email profilePicUrl')
      .populate('members', 'name email profilePicUrl');

    return res.status(201).json({ success: true, team: populatedTeam });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get authenticated user's team
// @route   GET /api/teams/myteam
// @access  Private
exports.getMyTeam = async (req, res) => {
  try {
    // Find team where user is creator or member
    const team = await Team.findOne({
      $or: [{ creator: req.user._id }, { members: req.user._id }],
    })
      .populate('creator', 'name email profilePicUrl')
      .populate('members', 'name email profilePicUrl');

    if (!team) {
      return res.json({ success: true, team: null });
    }

    return res.json({ success: true, team });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update team details
// @route   PUT /api/teams/:id
// @access  Private
exports.updateTeam = async (req, res) => {
  try {
    const { teamName, teamLogoUrl, memberEmails, matchesPlayed, wins, points } = req.body;
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found' });
    }

    // Only team creator or admin can edit
    if (team.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this team' });
    }

    // Handle team name change uniqueness check
    if (teamName && teamName !== team.teamName) {
      const nameExists = await Team.findOne({ teamName });
      if (nameExists) {
        return res.status(400).json({ success: false, message: 'Team name already taken' });
      }
      team.teamName = teamName;
    }

    if (teamLogoUrl !== undefined) {
      team.teamLogoUrl = teamLogoUrl;
    }

    // Only Admin can update stats directly, or let creator update it if we want it simple for testing
    // Let's allow both admin and creator (for easy testing/dev) but check role
    if (matchesPlayed !== undefined) team.matchesPlayed = Number(matchesPlayed);
    if (wins !== undefined) team.wins = Number(wins);
    if (points !== undefined) team.points = Number(points);

    // Resolve member emails
    if (memberEmails && Array.isArray(memberEmails)) {
      const memberIds = [team.creator]; // Keep creator as member
      for (const email of memberEmails) {
        const foundUser = await User.findOne({ email: email.trim() });
        if (foundUser && foundUser._id.toString() !== team.creator.toString() && !memberIds.some(id => id.toString() === foundUser._id.toString())) {
          memberIds.push(foundUser._id);
        }
      }
      team.members = memberIds;
    }

    const updatedTeam = await team.save();
    const populatedTeam = await Team.findById(updatedTeam._id)
      .populate('creator', 'name email profilePicUrl')
      .populate('members', 'name email profilePicUrl');

    return res.json({ success: true, team: populatedTeam });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete team
// @route   DELETE /api/teams/:id
// @access  Private
exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found' });
    }

    // Only team creator or admin can delete
    if (team.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this team' });
    }

    // Delete team
    await Team.findByIdAndDelete(req.params.id);

    // Also remove team reference from tournaments (if any)
    const Tournament = require('../models/Tournament');
    await Tournament.updateMany(
      { registeredTeams: req.params.id },
      { $pull: { registeredTeams: req.params.id } }
    );

    return res.json({ success: true, message: 'Team deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all teams (Leaderboard order)
// @route   GET /api/teams
// @access  Public
exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find({})
      .populate('creator', 'name email profilePicUrl')
      .sort({ points: -1, wins: -1, teamName: 1 });

    return res.json({ success: true, teams });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
