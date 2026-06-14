export const getToken = () => localStorage.getItem('token')
export const getUserId = () => localStorage.getItem('userId')

export const setToken = (token) => localStorage.setItem('token', token)
export const setUserId = (userId) => localStorage.setItem('userId', userId)

export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userId')
}

export const isAuthenticated = () => !!getToken()
