const express = require('express');
const User = require('../models/User');
const Problem = require('../models/Problem');
const Submission = require('../models/Submission');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Admin dashboard stats
router.get('/stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProblems = await Problem.countDocuments();
    const totalSubmissions = await Submission.countDocuments();
    const acceptedSubmissions = await Submission.countDocuments({ status: 'Accepted' });

    res.status(200).json({
      totalUsers,
      totalProblems,
      totalSubmissions,
      acceptedSubmissions,
      acceptanceRate: ((acceptedSubmissions / totalSubmissions) * 100).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching stats' });
  }
});

// Get all users (Admin)
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching users' });
  }
});

// Make user admin
router.put('/users/:userId/admin', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isAdmin: true },
      { new: true }
    );

    res.status(200).json({
      message: 'User promoted to admin',
      user
    });
  } catch (error) {
    res.status(500).json({ error: 'Error updating user' });
  }
});

// Remove admin
router.put('/users/:userId/remove-admin', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isAdmin: false },
      { new: true }
    );

    res.status(200).json({
      message: 'Admin privileges removed',
      user
    });
  } catch (error) {
    res.status(500).json({ error: 'Error updating user' });
  }
});

// Delete user (Admin)
router.delete('/users/:userId', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting user' });
  }
});

// Get all problems (Admin)
router.get('/problems', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const problems = await Problem.find().populate('createdBy', 'name email');
    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching problems' });
  }
});

// Get all submissions (Admin)
router.get('/submissions', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate('user', 'name email')
      .populate('problem', 'title')
      .sort({ createdAt: -1 });

    res.status(200).json(submissions);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching submissions' });
  }
});

module.exports = router;
