const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true
  },
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['python', 'javascript', 'java', 'cpp'],
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Compilation Error'],
    default: 'Pending'
  },
  runtime: {
    type: String,
    default: null
  },
  memory: {
    type: String,
    default: null
  },
  output: {
    type: String,
    default: null
  },
  error: {
    type: String,
    default: null
  },
  passedTestCases: {
    type: Number,
    default: 0
  },
  totalTestCases: {
    type: Number,
    default: 0
  },
  executionTime: {
    type: Number,
    default: null
  },
  // Points awarded for this submission (supports partial credit)
  pointsAwarded: {
    type: Number,
    default: 0
  },
  // Time taken by the submission in milliseconds (if available)
  timeTaken: {
    type: Number,
    default: null
  },
  memoryUsed: {
    type: Number,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Submission', submissionSchema);
