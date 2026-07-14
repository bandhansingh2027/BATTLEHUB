const express = require('express');
const router = express.Router();
const {
  createTeam,
  getMyTeam,
  updateTeam,
  deleteTeam,
  getTeams,
} = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createTeam)
  .get(getTeams);

router.get('/myteam', protect, getMyTeam);

router.route('/:id')
  .put(protect, updateTeam)
  .delete(protect, deleteTeam);

module.exports = router;
