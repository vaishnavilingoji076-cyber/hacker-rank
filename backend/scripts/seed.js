require('dotenv').config()
const mongoose = require('mongoose')
// faker v5/v6 compatibility
let faker
try {
  faker = require('faker')
} catch (e) {
  faker = require('@faker-js/faker').faker
}
const User = require('../models/User')
const Problem = require('../models/Problem')
const Submission = require('../models/Submission')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hackerrank-clone'

async function connect() {
  await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  console.log('Connected to MongoDB for seeding')
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

async function createSampleUsers() {
  const sample = [
    { name: 'Admin User', email: 'admin@example.com', password: 'Password123', isAdmin: true },
  ]

  // create additional users
  for (let i = 1; i <= 10; i++) {
    sample.push({
      name: `User ${i}`,
      email: `user${i}@example.com`,
      password: 'Password123',
      isAdmin: false
    })
  }

  const created = []
  for (const u of sample) {
    let user = await User.findOne({ email: u.email })
    if (!user) {
      user = new User(u)
      await user.save()
      console.log('Created user', u.email)
    } else {
      console.log('User exists, skipping:', u.email)
    }
    created.push(user)
  }
  return created
}

async function createProblems(count = 50, adminUser = null) {
  const categories = ['Arrays', 'Strings', 'Math', 'Graphs', 'Trees', 'DP', 'Greedy', 'Sorting']
  const difficulties = ['Easy', 'Medium', 'Hard']
  const problems = []

  for (let i = 1; i <= count; i++) {
    const difficulty = Math.random() < 0.5 ? 'Easy' : (Math.random() < 0.7 ? 'Medium' : 'Hard')
    const points = difficulty === 'Easy' ? 10 : difficulty === 'Medium' ? 20 : 30
    const tcCount = difficulty === 'Easy' ? 3 : 4

    const testCases = []
    for (let t = 0; t < tcCount; t++) {
      testCases.push({
        input: `${t + 1}`,
        output: `${t + 1}`,
        isHidden: t > 0
      })
    }

    const problem = new Problem({
      title: `Sample Problem ${i}: ${faker.hacker.verb()} ${faker.hacker.noun()}`,
      description: faker.lorem.paragraphs(2),
      difficulty,
      category: randomFrom(categories),
      tags: [faker.hacker.adjective(), faker.hacker.noun()],
      constraints: 'Time limit: default, Memory limit: default',
      inputFormat: 'Standard input',
      outputFormat: 'Standard output',
      examples: [{ input: '1', output: '1', explanation: 'Example' }],
      testCases,
      boilerplate: { javascript: '// write JS solution here', python: '# write Python solution here' },
      points,
      timeLimit: difficulty === 'Hard' ? 5 : 2,
      memoryLimit: 256,
      createdBy: adminUser ? adminUser._id : null
    })

    await problem.save()
    problems.push(problem)
    if (i % 10 === 0) console.log(`Created ${i} problems`)
  }
  return problems
}

async function createSubmissions(users, problems) {
  const submissions = []
  for (const user of users) {
    if (user.isAdmin) continue
    // each user will attempt a random number of problems
    const attempts = 10 + Math.floor(Math.random() * 20)
    const chosen = []
    for (let a = 0; a < attempts; a++) {
      const problem = randomFrom(problems)
      // avoid too many repeats
      if (chosen.length < 5 || Math.random() > 0.5) chosen.push(problem)
    }

    for (const problem of chosen) {
      const total = problem.testCases.length || 3
      const passed = Math.floor(Math.random() * (total + 1))
      const pointsAwarded = Math.round((problem.points || 10) * (passed / total))
      const status = passed === total ? 'Accepted' : 'Wrong Answer'

      const sub = new Submission({
        user: user._id,
        problem: problem._id,
        code: '// sample code',
        language: 'javascript',
        status,
        passedTestCases: passed,
        totalTestCases: total,
        pointsAwarded,
        createdAt: faker.date.recent(30)
      })
      await sub.save()
      submissions.push(sub)

      // update user and problem stats
      user.submissions = user.submissions || []
      user.submissions.push(sub._id)
      if (status === 'Accepted') {
        user.solvedProblems = user.solvedProblems || []
        if (!user.solvedProblems.find(id => id.toString() === problem._id.toString())) {
          user.solvedProblems.push(problem._id)
        }
      }
      user.score = (user.score || 0) + pointsAwarded

      problem.submissions = (problem.submissions || 0) + 1
      if (status === 'Accepted') problem.acceptedSubmissions = (problem.acceptedSubmissions || 0) + 1
      await problem.save()
    }
    await user.save()
  }
  return submissions
}

async function run() {
  try {
    await connect()

    const createdUsers = await createSampleUsers()
    const admin = createdUsers.find(u => u.isAdmin) || createdUsers[0]
    const problems = await createProblems(50, admin)
    const subs = await createSubmissions(createdUsers, problems)

    console.log('Seeding complete:')
    console.log('Users:', createdUsers.length)
    console.log('Problems:', problems.length)
    console.log('Submissions:', subs.length)
    process.exit(0)
  } catch (err) {
    console.error('Seeding error', err)
    process.exit(1)
  }
}

run()
