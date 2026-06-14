import React, { useState, useEffect } from 'react'
import axios from 'axios'
import '../styles/Leaderboard.css'

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchLeaderboard()
  }, [page])

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`/api/leaderboard?page=${page}`)
      setLeaderboard(response.data.leaderboard)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading leaderboard...</div>

  return (
    <div className="leaderboard-container">
      <h1>Global Leaderboard</h1>

      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Points</th>
            <th>Problems Solved</th>
            <th>Total Submissions</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map(user => (
            <tr key={user._id} className="leaderboard-row">
              <td className="rank">{user.rank}</td>
              <td className="user-info">
                <img src={user.avatar} alt={user.name} className="avatar" />
                <span>{user.name}</span>
              </td>
              <td className="score">{user.score}</td>
              <td className="solved">{user.solvedProblems?.length || 0}</td>
              <td className="submissions">{user.submissions?.length || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button 
          onClick={() => setPage(prev => Math.max(1, prev - 1))}
          disabled={page === 1}
          className="btn-prev"
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button 
          onClick={() => setPage(prev => prev + 1)}
          className="btn-next"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Leaderboard
