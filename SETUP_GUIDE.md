# HackerRank Clone - Complete Setup & Deployment Guide

## 📋 Project Overview

This is a full-stack MERN application that replicates the core features of HackerRank. It includes user authentication, problem management, online code editor with execution, real-time leaderboards, and an admin dashboard.

### Key Features Implemented:

✅ **User Authentication**
- Registration and login with JWT
- Secure password hashing with bcryptjs
- Protected routes and endpoints

✅ **Problem Management**
- Browse problems with search and filtering
- Problem descriptions with test cases
- Multiple language support (Python, JavaScript, Java, C++)

✅ **Online Code Editor**
- Monaco Editor integration
- Syntax highlighting
- Real-time code editing
- Multi-language support

✅ **Code Execution**
- Judge0 API integration
- Test case execution
- Submission tracking
- Status monitoring

✅ **User Profiles**
- Customizable user information
- Achievement tracking
- Submission history
- Statistics

✅ **Leaderboard**
- Global ranking system
- Score-based rankings
- Pagination support
- User statistics

✅ **Admin Dashboard**
- Platform statistics
- User management
- Problem management
- Submission monitoring

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ and npm
- MongoDB (local or Atlas)
- Judge0 API key (optional, for code execution)
- Git

### Installation

#### Windows Users:
```powershell
# Run the setup batch file
.\setup.bat

# Or install manually:
cd backend
npm install

cd ../frontend
npm install
```

#### Mac/Linux Users:
```bash
# Run the setup script
chmod +x setup.sh
./setup.sh

# Or install manually:
cd backend
npm install

cd ../frontend
npm install
```

---

## 🔧 Backend Setup

### 1. Configuration

Create `.env` file in the `backend` folder:

```env
# Server
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/hackerrank-clone
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hackerrank-clone

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# Judge0 (Optional - for code execution)
JUDGE0_API_KEY=your_judge0_api_key_here
JUDGE0_API_HOST=https://judge0-ce.p.rapidapi.com

# Client URL (for CORS)
CLIENT_URL=http://localhost:3000
```

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service (Windows):
mongod

# Or (Mac):
brew services start mongodb-community

# Or (Linux):
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

### 3. Judge0 API Key

1. Go to [Judge0 API](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up for free account
3. Get your API key
4. Add to `.env` file

### 4. Start Backend

```bash
cd backend
npm run dev
```

Server will run on `http://localhost:5000`

---

## 🎨 Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "confirmPassword": "securePassword123"
}

Response:
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "message": "User logged in successfully",
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

### User Endpoints

#### Get User Profile
```
GET /users/profile/:userId
Authorization: Bearer jwt_token

Response:
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "avatar_url",
  "bio": "Developer",
  "score": 100,
  "solvedProblems": ["problem_id1", "problem_id2"],
  "submissions": ["submission_id1"],
  ...
}
```

#### Update User Profile
```
PUT /users/profile/:userId
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "bio": "Full Stack Developer",
  "skills": ["JavaScript", "Python", "React"],
  "socialLinks": {
    "github": "https://github.com/username",
    "linkedin": "https://linkedin.com/in/username"
  }
}
```

### Problem Endpoints

#### Get All Problems
```
GET /problems?difficulty=Easy&category=Arrays&search=Two Sum
Authorization: Bearer jwt_token (optional)

Response: [problem objects array]
```

#### Get Single Problem
```
GET /problems/:problemId

Response: {problem object}
```

#### Create Problem (Admin Only)
```
POST /problems
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "title": "Two Sum",
  "description": "Given an array of integers...",
  "difficulty": "Easy",
  "category": "Arrays",
  "tags": ["array", "hash-map"],
  "constraints": "1 <= nums.length <= 10^4",
  "inputFormat": "nums: integer array, target: integer",
  "outputFormat": "integer array of indices",
  "examples": [
    {
      "input": "nums = [2,7,11,15], target = 9",
      "output": "[0,1]",
      "explanation": "nums[0] + nums[1] == 9"
    }
  ],
  "testCases": [
    {
      "input": "nums = [2,7,11,15], target = 9",
      "output": "[0,1]"
    }
  ],
  "boilerplate": {
    "python": "def twoSum(nums, target):\n    pass",
    "javascript": "function twoSum(nums, target) {\n    \n}",
    "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}",
    "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};"
  }
}
```

### Submission Endpoints

#### Submit Solution
```
POST /submissions/submit
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "problemId": "problem_id",
  "code": "function twoSum(nums, target) { ... }",
  "language": "javascript"
}

Response:
{
  "message": "Submission received",
  "submission": {
    "_id": "submission_id",
    "user": "user_id",
    "problem": "problem_id",
    "status": "Pending",
    "language": "javascript",
    "code": "...",
    ...
  }
}
```

#### Get User Submissions
```
GET /submissions/user/:userId
Authorization: Bearer jwt_token

Response: [submission objects array]
```

### Leaderboard Endpoints

#### Get Leaderboard
```
GET /leaderboard?page=1

Response:
{
  "leaderboard": [
    {
      "_id": "user_id",
      "name": "John Doe",
      "avatar": "avatar_url",
      "score": 500,
      "rank": 1,
      "solvedProblems": ["prob1", "prob2"],
      "submissions": ["sub1", "sub2"]
    }
  ],
  "totalUsers": 100,
  "page": 1,
  "totalPages": 2
}
```

### Admin Endpoints

#### Get Statistics
```
GET /admin/stats
Authorization: Bearer jwt_token (Admin required)

Response:
{
  "totalUsers": 100,
  "totalProblems": 50,
  "totalSubmissions": 1000,
  "acceptedSubmissions": 650,
  "acceptanceRate": "65.00"
}
```

#### Promote User to Admin
```
PUT /admin/users/:userId/admin
Authorization: Bearer jwt_token (Admin required)
```

#### Delete User
```
DELETE /admin/users/:userId
Authorization: Bearer jwt_token (Admin required)
```

---

## 🗂️ Project Structure

```
hackerrank-clone/
├── backend/
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Problem.js           # Problem schema
│   │   └── Submission.js        # Submission schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── userRoutes.js        # User endpoints
│   │   ├── problemRoutes.js     # Problem endpoints
│   │   ├── submissionRoutes.js  # Submission endpoints
│   │   ├── leaderboardRoutes.js # Leaderboard endpoints
│   │   └── adminRoutes.js       # Admin endpoints
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification
│   ├── server.js                # Entry point
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx       # Navigation component
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Problems.jsx
│   │   │   ├── CodeEditor.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   ├── Leaderboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js           # API call functions
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── Navbar.css
│   │   │   ├── Home.css
│   │   │   ├── Problems.css
│   │   │   ├── CodeEditor.css
│   │   │   ├── UserProfile.css
│   │   │   ├── Leaderboard.css
│   │   │   ├── AdminDashboard.css
│   │   │   └── Auth.css
│   │   ├── utils/
│   │   │   ├── api.js           # Axios instance
│   │   │   └── auth.js          # Auth utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tsconfig.json
│   ├── .gitignore
│   └── README.md
│
├── README.md
├── setup.sh
└── setup.bat
```

---

## 🔐 Authentication Flow

1. **Registration**: User submits form → Password hashed → User stored in DB → JWT token generated
2. **Login**: User submits credentials → Password verified → JWT token generated → Stored in localStorage
3. **Protected Routes**: Token sent in Authorization header → Verified by middleware → Request processed
4. **Logout**: Token removed from localStorage

---

## 💾 Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed),
  avatar: String,
  bio: String,
  skills: [String],
  socialLinks: {
    github: String,
    linkedin: String,
    twitter: String
  },
  isAdmin: Boolean,
  submissions: [ObjectId ref: Submission],
  solvedProblems: [ObjectId ref: Problem],
  score: Number,
  rank: Number,
  createdAt: Date
}
```

### Problem Schema
```javascript
{
  title: String (required),
  description: String (required),
  difficulty: String (Easy/Medium/Hard),
  category: String (required),
  tags: [String],
  constraints: String,
  inputFormat: String,
  outputFormat: String,
  examples: [{
    input: String,
    output: String,
    explanation: String
  }],
  testCases: [{
    input: String,
    output: String,
    isHidden: Boolean
  }],
  boilerplate: {
    python: String,
    javascript: String,
    java: String,
    cpp: String
  },
  submissions: Number,
  acceptedSubmissions: Number,
  createdBy: ObjectId ref: User,
  createdAt: Date
}
```

### Submission Schema
```javascript
{
  user: ObjectId ref: User (required),
  problem: ObjectId ref: Problem (required),
  code: String (required),
  language: String (python/javascript/java/cpp),
  status: String (Pending/Accepted/Wrong Answer/etc.),
  runtime: String,
  memory: String,
  output: String,
  error: String,
  passedTestCases: Number,
  totalTestCases: Number,
  executionTime: Number,
  createdAt: Date
}
```

---

## 🎯 Usage Examples

### For Users

1. **Register & Login**
   - Go to `/register` and create account
   - Or go to `/login` if already have account

2. **Browse Problems**
   - Go to `/problems`
   - Search or filter by difficulty
   - Click "Solve" on any problem

3. **Write & Submit Code**
   - Use online editor with preferred language
   - View problem examples
   - Click "Submit" to test solution
   - See results and pass status

4. **View Profile**
   - Go to `/profile/:userId`
   - See statistics and submission history
   - Edit profile information

5. **Check Leaderboard**
   - Go to `/leaderboard`
   - See global rankings
   - Compete with others

### For Admins

1. **Access Admin Dashboard**
   - Go to `/admin` (must be admin)
   - View platform statistics

2. **Manage Users**
   - Promote users to admin
   - Delete users if needed

3. **Manage Problems**
   - Create new problems
   - Edit existing problems
   - Delete problems

---

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Check MongoDB is running
- Verify connection string in `.env`
- Ensure IP whitelist on Atlas (if using cloud)

**Port Already in Use**
- Change PORT in `.env`
- Or kill existing process: `lsof -i :5000` (Mac/Linux)

**JWT Errors**
- Clear localStorage and login again
- Verify JWT_SECRET in `.env`

### Frontend Issues

**CORS Errors**
- Check CLIENT_URL in backend `.env`
- Verify proxy in `vite.config.js`

**Module Not Found**
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`
- Re-run `npm install`

**Port 3000 Already in Use**
- Change port in `vite.config.js`
- Or kill process: `lsof -i :3000`

---

## 🚀 Deployment

### Deploy Backend to Heroku

```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel
```

---

## 📝 License

MIT License - Free to use and modify

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

---

## 📧 Support

For issues or questions, please open an issue on GitHub or contact the developer.

---

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Judge0 API Docs](https://rapidapi.com/judge0-official/api/judge0-ce)

---

**Happy Coding! 🎉**
