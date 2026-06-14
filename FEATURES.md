# HackerRank Clone - Features & Architecture

## 🎯 Project Features

### User Features

#### Authentication & Account Management
- ✅ User registration with email validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Session management
- ✅ Logout functionality

#### User Profiles
- ✅ Customizable profile information
- ✅ Avatar/profile picture
- ✅ Bio and personal description
- ✅ Skills showcase
- ✅ Social media links (GitHub, LinkedIn, Twitter)
- ✅ View submission history
- ✅ Statistics display (problems solved, score, rank)

#### Problem Management
- ✅ Browse all problems
- ✅ Search problems by title
- ✅ Filter by difficulty level (Easy, Medium, Hard)
- ✅ Filter by category (Arrays, Strings, etc.)
- ✅ View detailed problem statements
- ✅ View problem examples and constraints
- ✅ Problem difficulty badges
- ✅ Submission statistics per problem

#### Online Code Editor
- ✅ Monaco Editor integration
- ✅ Multi-language support:
  - Python
  - JavaScript
  - Java
  - C++
- ✅ Real-time syntax highlighting
- ✅ Code indentation and formatting
- ✅ Language-specific boilerplate templates
- ✅ Full-screen editor option
- ✅ Code submission

#### Code Execution
- ✅ Judge0 API integration
- ✅ Run code against test cases
- ✅ Real-time execution feedback
- ✅ Display runtime and memory usage
- ✅ Test case pass/fail status
- ✅ Detailed error messages
- ✅ Multiple test case support

#### Leaderboard
- ✅ Global ranking system
- ✅ Score-based rankings
- ✅ User statistics display
- ✅ Pagination support (50 users per page)
- ✅ Solved problems count
- ✅ Total submissions count
- ✅ User avatars and names
- ✅ Real-time rank updates

#### Submission Tracking
- ✅ View all submissions
- ✅ Submission status tracking (Accepted, Wrong Answer, etc.)
- ✅ Code storage and retrieval
- ✅ Execution results
- ✅ Timestamp tracking
- ✅ Language identification

### Admin Features

#### Admin Dashboard
- ✅ Protected admin-only access
- ✅ Real-time platform statistics
- ✅ Total users count
- ✅ Total problems count
- ✅ Total submissions count
- ✅ Acceptance rate calculation

#### User Management
- ✅ View all users
- ✅ Promote users to admin
- ✅ Remove admin privileges
- ✅ Delete users
- ✅ User statistics overview

#### Problem Management
- ✅ Create new problems
- ✅ Edit existing problems
- ✅ Delete problems
- ✅ Set difficulty levels
- ✅ Add test cases
- ✅ Create problem examples
- ✅ Add language-specific boilerplate

#### Submission Management
- ✅ View all submissions
- ✅ Filter by user or problem
- ✅ View submission details
- ✅ Monitor execution status
- ✅ Analyze solution code

---

## 🏗️ Architecture Overview

### Technology Stack

#### Backend
- **Runtime**: Node.js
- **Framework**: Express.js (v4.18.2)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken v9.0.0)
- **Security**: bcryptjs for password hashing
- **Real-time**: Socket.io v4.5.4
- **External API**: Judge0 for code execution
- **HTTP Client**: Axios v1.3.4
- **Environment**: dotenv for configuration

#### Frontend
- **Library**: React v18.2.0
- **Build Tool**: Vite v4.1.0
- **Routing**: React Router DOM v6.8.0
- **HTTP Client**: Axios v1.3.4
- **Code Editor**: Monaco Editor (@monaco-editor/react v4.5.0)
- **Notifications**: React Hot Toast v2.4.0
- **State Management**: Zustand v4.3.2
- **Icons**: React Icons v4.7.1
- **Real-time**: Socket.io Client v4.5.4

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                        │
│              (React + Monaco Editor)                     │
└────────────────┬────────────────────────────────────────┘
                 │ HTTP & WebSocket
                 ▼
┌─────────────────────────────────────────────────────────┐
│              EXPRESS.JS SERVER                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Routes                                              │ │
│  │ - /auth (Register, Login)                           │ │
│  │ - /users (Profile, Statistics)                      │ │
│  │ - /problems (CRUD)                                  │ │
│  │ - /submissions (Execute, Track)                     │ │
│  │ - /leaderboard (Rankings)                           │ │
│  │ - /admin (Dashboard, Management)                    │ │
│  └─────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Middleware                                          │ │
│  │ - JWT Authentication                                │ │
│  │ - Admin Authorization                               │ │
│  │ - CORS                                              │ │
│  └─────────────────────────────────────────────────────┘ │
└────────────────┬────────────────────────────────────────┘
                 │
         ┌───────┴───────┐
         ▼               ▼
     ┌────────┐     ┌──────────────┐
     │MongoDB │     │  Judge0 API  │
     │        │     │   (Exec)     │
     └────────┘     └──────────────┘
```

### Data Flow

#### Code Submission Flow
```
User writes code in Editor
        ▼
User clicks Submit
        ▼
Code sent to Backend
        ▼
Submission saved to MongoDB
        ▼
Judge0 API called with code & test cases
        ▼
Judge0 executes code
        ▼
Results returned to Backend
        ▼
Submission status updated
        ▼
Results sent to Frontend
        ▼
User sees results in UI
```

#### Authentication Flow
```
User submits credentials
        ▼
Backend validates email & password
        ▼
JWT token generated
        ▼
Token sent to Frontend
        ▼
Token stored in localStorage
        ▼
Token sent with each request in header
        ▼
Backend verifies token
        ▼
Request processed if valid
```

---

## 📊 Database Models

### User Model
```javascript
{
  // Basic Info
  name: String,
  email: String (unique),
  password: String (hashed),
  
  // Profile
  avatar: String (URL),
  bio: String,
  skills: [String],
  socialLinks: {
    github: String,
    linkedin: String,
    twitter: String
  },
  
  // Privileges
  isAdmin: Boolean,
  
  // Relations
  submissions: [Submission],
  solvedProblems: [Problem],
  
  // Stats
  score: Number,
  rank: Number,
  
  // Metadata
  createdAt: Date
}
```

### Problem Model
```javascript
{
  // Content
  title: String,
  description: String,
  difficulty: String (Easy/Medium/Hard),
  category: String,
  tags: [String],
  
  // Details
  constraints: String,
  inputFormat: String,
  outputFormat: String,
  
  // Examples & Tests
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
  
  // Templates
  boilerplate: {
    python: String,
    javascript: String,
    java: String,
    cpp: String
  },
  
  // Stats
  submissions: Number,
  acceptedSubmissions: Number,
  
  // Metadata
  createdBy: User,
  createdAt: Date
}
```

### Submission Model
```javascript
{
  // Relations
  user: User,
  problem: Problem,
  
  // Submission
  code: String,
  language: String,
  status: String,
  
  // Results
  runtime: String,
  memory: String,
  output: String,
  error: String,
  passedTestCases: Number,
  totalTestCases: Number,
  executionTime: Number,
  
  // Metadata
  createdAt: Date
}
```

---

## 🔄 API Endpoints Summary

### Authentication (7 endpoints)
- POST /auth/register
- POST /auth/login

### Users (3 endpoints)
- GET /users
- GET /users/profile/:userId
- PUT /users/profile/:userId

### Problems (5 endpoints)
- GET /problems (with filters)
- GET /problems/:problemId
- POST /problems (admin)
- PUT /problems/:problemId (admin)
- DELETE /problems/:problemId (admin)

### Submissions (3 endpoints)
- POST /submissions/submit
- GET /submissions/user/:userId
- GET /submissions/:submissionId

### Leaderboard (1 endpoint)
- GET /leaderboard

### Admin (7 endpoints)
- GET /admin/stats
- GET /admin/users
- PUT /admin/users/:userId/admin
- DELETE /admin/users/:userId
- GET /admin/problems
- GET /admin/submissions

**Total: 26 API endpoints**

---

## 🛡️ Security Features

✅ **Password Security**
- Passwords hashed with bcryptjs (10 salt rounds)
- Never stored in plain text

✅ **Authentication**
- JWT token-based authentication
- Token expiry (7 days default)
- Protected routes with middleware

✅ **Authorization**
- Role-based access control (User/Admin)
- Admin-only endpoints protected
- User can only modify own profile

✅ **Data Validation**
- Input validation on all endpoints
- Email format validation
- Required field checking

✅ **CORS Protection**
- CORS configured for specific origins
- Prevents cross-origin attacks

✅ **HTTP Security**
- HTTPS ready for production
- Secure headers with Express

---

## 📱 Responsive Design

- ✅ Mobile-friendly interface
- ✅ Tablet optimized layouts
- ✅ Desktop full features
- ✅ Flexible grid layouts
- ✅ Touch-friendly buttons
- ✅ Adaptive code editor
- ✅ Mobile navigation

---

## ⚡ Performance Optimizations

- ✅ Lazy loading components
- ✅ Code splitting with Vite
- ✅ Efficient database queries with Mongoose
- ✅ Indexed MongoDB fields
- ✅ Pagination for large datasets
- ✅ Debounced search
- ✅ Optimized re-renders in React
- ✅ CSS minification

---

## 🚀 Future Enhancement Ideas

- [ ] Real-time collaboration on problems
- [ ] Discussion forums
- [ ] Code challenges/contests
- [ ] Video tutorials
- [ ] Company-specific problems
- [ ] Interview preparation mode
- [ ] Problem editorials
- [ ] Mobile application
- [ ] Plagiarism detection
- [ ] Code templates/snippets
- [ ] Analytics dashboard
- [ ] Problem difficulty predictions
- [ ] Personalized recommendations
- [ ] Social features (follow, messaging)
- [ ] Problem bookmarking
- [ ] Submission sharing

---

## 📚 File Statistics

- **Backend Files**: 9 files
  - Models: 3
  - Routes: 6
  - Middleware: 1
  - Config: 2

- **Frontend Files**: 24+ files
  - Pages: 8
  - Components: 1
  - Services: 1
  - Utils: 2
  - Styles: 11
  - Config: 3+

- **Configuration Files**: 7
  - .env files
  - Package files
  - Config files

- **Documentation**: 4
  - README files
  - Setup guide
  - Features document

**Total: 45+ files**

---

## 📖 Getting Started Checklist

- [ ] Clone/download the repository
- [ ] Install Node.js if not installed
- [ ] Install MongoDB locally or use Atlas
- [ ] Copy `.env.example` to `.env` in backend
- [ ] Fill in environment variables
- [ ] Run `npm install` in backend and frontend
- [ ] Start MongoDB service
- [ ] Start backend: `npm run dev` (from backend folder)
- [ ] Start frontend: `npm run dev` (from frontend folder)
- [ ] Open `http://localhost:3000` in browser
- [ ] Register a new account
- [ ] Explore the application
- [ ] Create some problems (as admin)
- [ ] Solve some problems

---

## 🎉 Congratulations!

You now have a fully functional HackerRank clone with all major features!

**Happy coding! 💻**
