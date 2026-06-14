const express = require('express');
const axios = require('axios');
const Submission = require('../models/Submission');
const Problem = require('../models/Problem');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

const JUDGE0_API_HOST = process.env.JUDGE0_API_HOST || 'https://judge0-ce.p.rapidapi.com';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';

// Language to Judge0 ID mapping
const languageMap = {
  python: 71,
  javascript: 63,
  java: 62,
  cpp: 54
};

// Submit code
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { problemId, code, language } = req.body;

    if (!problemId || !code || !language) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    const submission = new Submission({
      user: req.user._id,
      problem: problemId,
      code,
      language,
      status: 'Pending'
    });

    await submission.save();

    // Execute code with Judge0
    executeCode(code, language, problem.testCases, submission._id);

    res.status(201).json({
      message: 'Submission received',
      submission
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error submitting code' });
  }
});

// Execute code using Judge0 API
async function executeCode(code, language, testCases, submissionId) {
  try {
    const languageId = languageMap[language];
    let passedTestCases = 0;
    let totalTestCases = testCases.length;

    for (let testCase of testCases) {
      const response = await axios.post(`${JUDGE0_API_HOST}/submissions?base64_encoded=false&wait=true`, {
        source_code: code,
        language_id: languageId,
        stdin: testCase.input,
        expected_output: testCase.output
      }, {
        headers: {
          'X-RapidAPI-Key': JUDGE0_API_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        }
      });

      if (response.data.status_id === 3) { // Accepted
        passedTestCases++;
      }
      // Optionally capture execution details from Judge0 (if provided)
      // we skip aggregating per-test times here for brevity
    }

    const submission = await Submission.findById(submissionId);

    // Update problem statistics and score awarding
    const problemDoc = await Problem.findById(submission.problem);
    if (problemDoc) {
      problemDoc.submissions = (problemDoc.submissions || 0) + 1;
    }

    // Calculate points (support partial credit)
    const problemPoints = (problemDoc && problemDoc.points) ? problemDoc.points : 10;
    const pointsAwarded = Math.round(problemPoints * (passedTestCases / totalTestCases));

    if (passedTestCases === totalTestCases) {
      submission.status = 'Accepted';
      // Mark solved only on full pass
      const user = await User.findById(submission.user);
      if (user && !user.solvedProblems.includes(submission.problem)) {
        user.solvedProblems.push(submission.problem);
      }
      if (user) {
        user.score = (user.score || 0) + pointsAwarded;
        await user.save();
      }
      if (problemDoc) {
        problemDoc.acceptedSubmissions = (problemDoc.acceptedSubmissions || 0) + 1;
      }
    } else {
      submission.status = 'Wrong Answer';
      // Partial points for partial passes
      const user = await User.findById(submission.user);
      if (user) {
        user.score = (user.score || 0) + pointsAwarded;
        await user.save();
      }
    }

    // Persist submission data
    submission.passedTestCases = passedTestCases;
    submission.totalTestCases = totalTestCases;
    submission.pointsAwarded = pointsAwarded;
    await submission.save();

    if (problemDoc) await problemDoc.save();
  } catch (error) {
    console.error('Execution error:', error);
  }
}

// Get user submissions
router.get('/user/:userId', async (req, res) => {
  try {
    const submissions = await Submission.find({ user: req.params.userId })
      .populate('problem', 'title')
      .sort({ createdAt: -1 });

    res.status(200).json(submissions);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching submissions' });
  }
});

// Get submission details
router.get('/:submissionId', async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.submissionId)
      .populate('user', 'name email')
      .populate('problem', 'title description');

    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.status(200).json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching submission' });
  }
});

module.exports = router;
