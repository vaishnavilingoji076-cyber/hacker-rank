const express = require('express');
const Problem = require('../models/Problem');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all problems
router.get('/', async (req, res) => {
  try {
    const { difficulty, category, search } = req.query;
    let query = {};

    if (difficulty) query.difficulty = difficulty;
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };

    const problems = await Problem.find(query);
    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching problems' });
  }
});

// Get single problem
router.get('/:problemId', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.problemId)
      .populate('createdBy', 'name email');
    
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    res.status(200).json(problem);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching problem' });
  }
});

// Create problem (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, difficulty, category, tags, constraints, inputFormat, outputFormat, examples, testCases, boilerplate } = req.body;

    const problem = new Problem({
      title,
      description,
      difficulty,
      category,
      tags,
      constraints,
      inputFormat,
      outputFormat,
      examples,
      testCases,
      boilerplate,
      createdBy: req.user._id
    });

    await problem.save();

    res.status(201).json({
      message: 'Problem created successfully',
      problem
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating problem' });
  }
});

// Update problem (Admin only)
router.put('/:problemId', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    let problem = await Problem.findById(req.params.problemId);

    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    Object.assign(problem, req.body);
    await problem.save();

    res.status(200).json({
      message: 'Problem updated successfully',
      problem
    });
  } catch (error) {
    res.status(500).json({ error: 'Error updating problem' });
  }
});

// Delete problem (Admin only)
router.delete('/:problemId', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const problem = await Problem.findByIdAndDelete(req.params.problemId);

    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    res.status(200).json({
      message: 'Problem deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting problem' });
  }
});

module.exports = router;
