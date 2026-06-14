const express = require('express');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get user profile
router.get('/profile/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate({
        path: 'submissions',
        populate: { path: 'problem', select: 'title points' }
      })
      .populate({ path: 'solvedProblems', select: 'title points difficulty' });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching user profile' });
  }
});

// Update user profile
router.put('/profile/:userId', authMiddleware, async (req, res) => {
  try {
    const { name, bio, avatar, skills, socialLinks } = req.body;

    let user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (avatar) user.avatar = avatar;
    if (skills) user.skills = skills;
    if (socialLinks) user.socialLinks = socialLinks;

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    res.status(500).json({ error: 'Error updating profile' });
  }
});

// Get all users (for leaderboard)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ score: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching users' });
  }
});

module.exports = router;
