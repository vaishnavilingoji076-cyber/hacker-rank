import React, { useState, useEffect } from 'react'
import axios from 'axios'
import '../styles/AdminDashboard.css'

function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [problems, setProblems] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [activeTab, setActiveTab] = useState('stats')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
    fetchUsers()
    fetchProblems()
    fetchLeaderboard()
  }, [])

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setStats(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching stats:', error)
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsers(response.data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const fetchProblems = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/admin/problems', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setProblems(response.data)
    } catch (error) {
      console.error('Error fetching problems:', error)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/leaderboard?page=1', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setLeaderboard(response.data.leaderboard || [])
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    }
  }

  const promoteUser = async (userId) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put(`/api/admin/users/${userId}/admin`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchUsers()
    } catch (error) {
      console.error('Error promoting user:', error)
    }
  }

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure?')) {
      try {
        const token = localStorage.getItem('token')
        await axios.delete(`/api/admin/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        fetchUsers()
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  if (loading) return <div className="loading">Loading admin dashboard...</div>

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`tab-btn ${activeTab === 'problems' ? 'active' : ''}`}
          onClick={() => setActiveTab('problems')}
        >
          Problems
        </button>
        <button 
          className={`tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('leaderboard')}
        >
          Leaderboard
        </button>
      </div>

      {activeTab === 'stats' && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-value">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Problems</h3>
            <p className="stat-value">{stats.totalProblems}</p>
          </div>
          <div className="stat-card">
            <h3>Total Submissions</h3>
            <p className="stat-value">{stats.totalSubmissions}</p>
          </div>
          <div className="stat-card">
            <h3>Acceptance Rate</h3>
            <p className="stat-value">{stats.acceptanceRate}%</p>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="users-section">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Score</th>
                <th>Admin</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.score}</td>
                  <td>{user.isAdmin ? 'Yes' : 'No'}</td>
                  <td>
                    {!user.isAdmin && (
                      <button 
                        onClick={() => promoteUser(user._id)}
                        className="btn-action btn-promote"
                      >
                        Promote
                      </button>
                    )}
                    <button 
                      onClick={() => deleteUser(user._id)}
                      className="btn-action btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'problems' && (
        <div className="problems-section">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Difficulty</th>
                <th>Submissions</th>
                <th>Accepted</th>
              </tr>
            </thead>
            <tbody>
              {problems.map(problem => (
                <tr key={problem._id}>
                  <td>{problem.title}</td>
                  <td>{problem.difficulty}</td>
                  <td>{problem.submissions}</td>
                  <td>{problem.acceptedSubmissions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="leaderboard-section">
          <h2>Top Users</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Points</th>
                <th>Solved</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map(user => (
                <tr key={user._id}>
                  <td>{user.rank}</td>
                  <td>{user.name}</td>
                  <td>{user.score}</td>
                  <td>{user.solvedProblems?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
