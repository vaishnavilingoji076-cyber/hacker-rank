import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import '../styles/UserProfile.css'

function UserProfile() {
  const { userId } = useParams()
  const [user, setUser] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    fetchUserProfile()
    fetchUserSubmissions()
  }, [userId])

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get(`/api/users/profile/${userId}`)
      setUser(response.data)
      setFormData(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching user profile:', error)
      setLoading(false)
    }
  }

  const fetchUserSubmissions = async () => {
    try {
      const response = await axios.get(`/api/submissions/user/${userId}`)
      setSubmissions(response.data)
    } catch (error) {
      console.error('Error fetching submissions:', error)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.put(`/api/users/profile/${userId}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUser(formData)
      setEditing(false)
    } catch (error) {
      console.error('Error updating profile:', error)
    }
  }

  if (loading) return <div className="loading">Loading profile...</div>

  const acceptanceRate = submissions.length > 0 
    ? (submissions.filter(s => s.status === 'Accepted').length / submissions.length * 100).toFixed(2)
    : 0

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
        <div className="profile-info">
          <h1>{user?.name}</h1>
          <p className="rank">Rank: {user?.rank || 'N/A'}</p>
          <p className="score">Score: {user?.score}</p>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>About</h2>
          {editing ? (
            <div className="edit-form">
              <input
                type="text"
                name="bio"
                value={formData.bio || ''}
                onChange={handleInputChange}
                placeholder="Bio"
                className="input-field"
              />
              <input
                type="text"
                name="name"
                value={formData.name || ''}
                onChange={handleInputChange}
                placeholder="Name"
                className="input-field"
              />
              <button onClick={handleSaveProfile} className="btn btn-save">Save</button>
              <button onClick={() => setEditing(false)} className="btn btn-cancel">Cancel</button>
            </div>
          ) : (
            <>
              <p>{user?.bio || 'No bio added'}</p>
              {userId === localStorage.getItem('userId') && (
                <button onClick={() => setEditing(true)} className="btn btn-edit">Edit Profile</button>
              )}
            </>
          )}
        </div>

        <div className="stats-section">
          <div className="stat">
            <h3>Submissions</h3>
            <p className="stat-value">{submissions.length}</p>
          </div>
          <div className="stat">
            <h3>Solved</h3>
            <p className="stat-value">{user?.solvedProblems?.length || 0}</p>
          </div>
          <div className="stat">
            <h3>Acceptance Rate</h3>
            <p className="stat-value">{acceptanceRate}%</p>
          </div>
        </div>

        <div className="submissions-section">
          <h2>Recent Submissions</h2>
          {submissions.length > 0 ? (
            <table className="submissions-table">
              <thead>
                <tr>
                  <th>Problem</th>
                  <th>Status</th>
                  <th>Language</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {submissions.slice(0, 10).map(submission => (
                  <tr key={submission._id}>
                    <td>{submission.problem?.title}</td>
                    <td>
                      <span className={`status ${submission.status.toLowerCase().replace(' ', '-')}`}>
                        {submission.status}
                      </span>
                    </td>
                    <td>{submission.language}</td>
                    <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No submissions yet</p>
          )}
        </div>
        <div className="solved-section">
          <h2>Solved Problems</h2>
          {user?.solvedProblems && user.solvedProblems.length > 0 ? (
            <table className="solved-table">
              <thead>
                <tr>
                  <th>Problem</th>
                  <th>Points</th>
                  <th>Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {user.solvedProblems.map(p => (
                  <tr key={p._id}>
                    <td>{p.title}</td>
                    <td>{p.points || 0}</td>
                    <td>{p.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No solved problems yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserProfile
