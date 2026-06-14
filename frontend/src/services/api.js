import api from '../utils/api'

export const authService = {
  register: async (data) => {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  login: async (data) => {
    const response = await api.post('/auth/login', data)
    return response.data
  }
}

export const userService = {
  getProfile: async (userId) => {
    const response = await api.get(`/users/profile/${userId}`)
    return response.data
  },

  updateProfile: async (userId, data) => {
    const response = await api.put(`/users/profile/${userId}`, data)
    return response.data
  },

  getAllUsers: async () => {
    const response = await api.get('/users')
    return response.data
  }
}

export const problemService = {
  getProblems: async (filters = {}) => {
    const response = await api.get('/problems', { params: filters })
    return response.data
  },

  getProblem: async (problemId) => {
    const response = await api.get(`/problems/${problemId}`)
    return response.data
  },

  createProblem: async (data) => {
    const response = await api.post('/problems', data)
    return response.data
  },

  updateProblem: async (problemId, data) => {
    const response = await api.put(`/problems/${problemId}`, data)
    return response.data
  },

  deleteProblem: async (problemId) => {
    const response = await api.delete(`/problems/${problemId}`)
    return response.data
  }
}

export const submissionService = {
  submit: async (data) => {
    const response = await api.post('/submissions/submit', data)
    return response.data
  },

  getUserSubmissions: async (userId) => {
    const response = await api.get(`/submissions/user/${userId}`)
    return response.data
  },

  getSubmission: async (submissionId) => {
    const response = await api.get(`/submissions/${submissionId}`)
    return response.data
  }
}

export const leaderboardService = {
  getLeaderboard: async (page = 1) => {
    const response = await api.get('/leaderboard', { params: { page } })
    return response.data
  }
}

export const adminService = {
  getStats: async () => {
    const response = await api.get('/admin/stats')
    return response.data
  },

  getUsers: async () => {
    const response = await api.get('/admin/users')
    return response.data
  },

  promoteUser: async (userId) => {
    const response = await api.put(`/admin/users/${userId}/admin`)
    return response.data
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/admin/users/${userId}`)
    return response.data
  },

  getProblems: async () => {
    const response = await api.get('/admin/problems')
    return response.data
  },

  getSubmissions: async () => {
    const response = await api.get('/admin/submissions')
    return response.data
  }
}
