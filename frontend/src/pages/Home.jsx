import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Master Coding Challenges</h1>
        <p>Improve your coding skills with our comprehensive problem set</p>
        <div className="cta-buttons">
          <Link to="/problems" className="btn btn-primary">Get Started</Link>
          <Link to="/leaderboard" className="btn btn-secondary">View Leaderboard</Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>📚 Rich Problem Set</h3>
          <p>Hundreds of problems across multiple difficulty levels and topics</p>
        </div>
        <div className="feature-card">
          <h3>💻 Online Code Editor</h3>
          <p>Write, compile and execute code in multiple languages</p>
        </div>
        <div className="feature-card">
          <h3>🏆 Leaderboard</h3>
          <p>Compete with other users and climb the global ranking</p>
        </div>
        <div className="feature-card">
          <h3>👤 User Profile</h3>
          <p>Track your progress and showcase your achievements</p>
        </div>
      </div>
    </div>
  )
}

export default Home
