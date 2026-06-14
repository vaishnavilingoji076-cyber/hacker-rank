# HackerRank Clone - MERN Stack

A full-featured HackerRank clone built with MERN (MongoDB, Express, React, Node.js) stack.

## Features

### User Features
- ✅ User Authentication (Register/Login with JWT)
- ✅ User Profiles with customizable information
- ✅ Problem Management (Browse, Search, Filter)
- ✅ Online Code Editor (Monaco Editor)
- ✅ Code Execution (Judge0 API integration)
- ✅ Global Leaderboard
- ✅ Submission Tracking

### Admin Features
- ✅ Admin Dashboard with statistics
- ✅ User Management (Promote to Admin, Delete)
- ✅ Problem Management (Create, Edit, Delete)
- ✅ Submission Monitoring
- ✅ Platform Statistics

## Project Structure

```
hackerrank-clone/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Problem.js
│   │   └── Submission.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── problemRoutes.js
│   │   ├── submissionRoutes.js
│   │   ├── leaderboardRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Problems.jsx
    │   │   ├── CodeEditor.jsx
    │   │   ├── UserProfile.jsx
    │   │   ├── Leaderboard.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   ├── styles/
    │   │   ├── index.css
    │   │   ├── Navbar.css
    │   │   ├── Home.css
    │   │   ├── Problems.css
    │   │   ├── CodeEditor.css
    │   │   ├── UserProfile.css
    │   │   ├── Leaderboard.css
    │   │   ├── AdminDashboard.css
    │   │   └── Auth.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Judge0 API key (for code execution)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hackerrank-clone
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
JUDGE0_API_KEY=your_judge0_api_key
JUDGE0_API_HOST=https://judge0-ce.p.rapidapi.com
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/profile/:userId` - Get user profile
- `PUT /api/users/profile/:userId` - Update user profile

### Problems
- `GET /api/problems` - Get all problems
- `GET /api/problems/:problemId` - Get single problem
- `POST /api/problems` - Create problem (Admin only)
- `PUT /api/problems/:problemId` - Update problem (Admin only)
- `DELETE /api/problems/:problemId` - Delete problem (Admin only)

### Submissions
- `POST /api/submissions/submit` - Submit code
- `GET /api/submissions/user/:userId` - Get user submissions
- `GET /api/submissions/:submissionId` - Get submission details

### Leaderboard
- `GET /api/leaderboard` - Get global leaderboard

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:userId/admin` - Promote to admin
- `DELETE /api/admin/users/:userId` - Delete user
- `GET /api/admin/problems` - Get all problems
- `GET /api/admin/submissions` - Get all submissions

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Socket.io** - Real-time communication
- **Axios** - HTTP client

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Monaco Editor** - Code editor
- **Vite** - Build tool
- **CSS3** - Styling

## Features in Detail

### User Authentication
- Secure registration and login
- JWT token-based authentication
- Password hashing with bcryptjs

### Code Editor
- Multi-language support (Python, JavaScript, Java, C++)
- Real-time code editor with syntax highlighting
- Code execution using Judge0 API
- Test case validation

### Problem Management
- Browse and search problems
- Filter by difficulty and category
- Problem descriptions with examples
- Custom test cases

### Leaderboard
- Global ranking system
- Score-based ranking
- Pagination support
- User statistics

### Admin Dashboard
- Real-time statistics
- User management
- Problem management
- Submission monitoring

## Future Enhancements

- [ ] Real-time collaboration
- [ ] Discussion forum
- [ ] Code contests
- [ ] Mobile app
- [ ] Video tutorials
- [ ] Problem editorial
- [ ] Mock interviews
- [ ] Company-specific questions

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

MIT License - feel free to use this project for any purpose.

## Contact

For any queries or suggestions, feel free to reach out!
