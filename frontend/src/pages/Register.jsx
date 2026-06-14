import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import '../styles/Auth.css'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear the field-specific error when user edits
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Client-side validation
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required'
    const emailRegex = /^\S+@\S+\.\S+$/
    if (!emailRegex.test(formData.email)) nextErrors.email = 'Enter a valid email'
    if (formData.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      // show the first error as a toast as well
      const first = nextErrors[Object.keys(nextErrors)[0]]
      toast.error(first)
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/auth/register', formData)
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userId', response.data.user._id)
      toast.success('Registered successfully!')
      navigate('/')
    } catch (error) {
      const msg = error.response?.data?.error || 'Error registering'
      // map server validation to fields if possible
      if (msg && msg.toLowerCase().includes('email')) setErrors(prev => ({ ...prev, email: msg }))
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input-field"
          />
          {errors.name && <div className="field-error">{errors.name}</div>}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />
          {errors.email && <div className="field-error">{errors.email}</div>}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />
          {errors.password && <div className="field-error">{errors.password}</div>}
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="input-field"
          />
          {errors.confirmPassword && <div className="field-error">{errors.confirmPassword}</div>}
          <button type="submit" disabled={loading} className="btn btn-submit">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p>Already have an account? <a href="/login">Login here</a></p>
      </div>
    </div>
  )
}

export default Register
