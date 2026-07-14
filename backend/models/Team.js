const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema(
  {
    teamName: {
      type: String,
      required: [true, 'Please add a team name'],
      unique: true,
      trim: true,
    },
    teamLogoUrl: {
      type: String,
      default: 'https://api.dicebear.com/7.x/identicon/svg?seed=BattleHubTeam',
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    matchesPlayed: {
      type: Number,
      default: 0,
    },
    wins: {
      type: Number,
      default: 0,
    },
    points: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Team', TeamSchema);
