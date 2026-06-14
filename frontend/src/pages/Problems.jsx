import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import '../styles/Problems.css'

function Problems() {
  const [problems, setProblems] = useState([])
  const [filteredProblems, setFilteredProblems] = useState([])
  const [difficulty, setDifficulty] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProblems()
  }, [])

  useEffect(() => {
    filterProblems()
  }, [problems, difficulty, search])

  const fetchProblems = async () => {
    try {
      const response = await axios.get('/api/problems')
      setProblems(response.data)
      setFilteredProblems(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching problems:', error)
      setLoading(false)
    }
  }

  const filterProblems = () => {
    let filtered = problems

    if (difficulty) {
      filtered = filtered.filter(p => p.difficulty === difficulty)
    }

    if (search) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    }

    setFilteredProblems(filtered)
  }

  if (loading) return <div className="loading">Loading problems...</div>

  return (
    <div className="problems-container">
      <div className="filters">
        <input
          type="text"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select 
          value={difficulty} 
          onChange={(e) => setDifficulty(e.target.value)}
          className="filter-select"
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="problems-list">
        <table className="problems-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Difficulty</th>
              <th>Category</th>
              <th>Submissions</th>
              <th>Accepted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProblems.map(problem => (
              <tr key={problem._id}>
                <td>{problem.title}</td>
                <td>
                  <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td>{problem.category}</td>
                <td>{problem.submissions}</td>
                <td>{problem.acceptedSubmissions}</td>
                <td>
                  <Link to={`/problems/${problem._id}`} className="btn-solve">
                    Solve
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Problems
