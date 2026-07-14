const mongoose = require('mongoose');

const TournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a tournament name'],
      trim: true,
    },
    gameName: {
      type: String,
      required: [true, 'Please add a game name'],
      trim: true,
    },
    prizePool: {
      type: String,
      required: [true, 'Please add a prize pool value'],
    },
    tournamentDate: {
      type: Date,
      required: [true, 'Please add a tournament date'],
    },
    entryFee: {
      type: Number,
      required: [true, 'Please add an entry fee (can be 0)'],
      default: 0,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    registeredTeams: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team',
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Tournament', TournamentSchema);
