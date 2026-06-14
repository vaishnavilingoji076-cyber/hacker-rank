const express = require('express');
const User = require('../models/User');

const router = express.Router();

// Get leaderboard
router.get('/', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = 50;
    const skip = (page - 1) * limit;

    // Sort by score (desc) and fallback to number of solved problems
    const users = await User.find()
      .sort({ score: -1 })
      .limit(limit)
      .skip(skip)
      .select('name avatar score rank solvedProblems submissions');

    const totalUsers = await User.countDocuments();

    // Assign ranks (page-aware)
    const rankedUsers = users.map((user, index) => ({
      ...user.toObject(),
      rank: skip + index + 1
    }));

    res.status(200).json({
      leaderboard: rankedUsers,
      totalUsers,
      page,
      totalPages: Math.ceil(totalUsers / limit)
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching leaderboard' });
  }
});

module.exports = router;
