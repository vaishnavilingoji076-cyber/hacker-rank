# HackerRank Clone Backend

Express.js backend API for HackerRank Clone

## Setup

1. Install dependencies: `npm install`
2. Create `.env` file with required variables (see .env.example)
3. Start server: `npm run dev`

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time
- `JUDGE0_API_KEY` - Judge0 API key
- `JUDGE0_API_HOST` - Judge0 API host

## API Routes

All routes are prefixed with `/api`

### Auth Routes (`/auth`)
- POST `/register` - Register user
- POST `/login` - Login user

### User Routes (`/users`)
- GET `/` - Get all users
- GET `/profile/:userId` - Get user profile
- PUT `/profile/:userId` - Update profile

### Problem Routes (`/problems`)
- GET `/` - Get all problems (with filters)
- GET `/:problemId` - Get single problem
- POST `/` - Create problem (Admin)
- PUT `/:problemId` - Update problem (Admin)
- DELETE `/:problemId` - Delete problem (Admin)

### Submission Routes (`/submissions`)
- POST `/submit` - Submit solution
- GET `/user/:userId` - Get user submissions
- GET `/:submissionId` - Get submission details

### Leaderboard Routes (`/leaderboard`)
- GET `/` - Get leaderboard

### Admin Routes (`/admin`)
- GET `/stats` - Get statistics
- GET `/users` - Get all users
- PUT `/users/:userId/admin` - Promote to admin
- DELETE `/users/:userId` - Delete user
- GET `/problems` - Get all problems
- GET `/submissions` - Get all submissions
