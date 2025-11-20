// Keys for localStorage
const AUTH_TOKEN_KEY = 'auth_token'
const USER_INFO_KEY = 'user_info'
const USER_CREDENTIALS_KEY = 'user_credentials' // New key for storing credentials

// Get stored authentication data
export const getStoredAuthData = () => {
  try {
    const token = localStorage.getItem(AUTH_TOKEN_KEY)
    const userString = localStorage.getItem(USER_INFO_KEY)
    
    const user = userString ? JSON.parse(userString) : null
    
    return {
      token,
      user
    }
  } catch (error) {
    console.error('Error reading auth data from localStorage:', error)
    return {
      token: null,
      user: null
    }
  }
}

// Set authentication data in localStorage
export const setStoredAuthData = (authData) => {
  try {
    const { token, user } = authData
    
    if (token) {
      localStorage.setItem(AUTH_TOKEN_KEY, token)
    }
    
    if (user) {
      localStorage.setItem(USER_INFO_KEY, JSON.stringify(user))
    }
  } catch (error) {
    console.error('Error storing auth data in localStorage:', error)
    throw new Error('Failed to save authentication data')
  }
}

// Clear authentication data from localStorage (but keep credentials)
export const clearStoredAuthData = () => {
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(USER_INFO_KEY)
    // Note: We DON'T remove USER_CREDENTIALS_KEY here
  } catch (error) {
    console.error('Error clearing auth data from localStorage:', error)
  }
}

// Store user credentials for auto-login
export const storeUserCredentials = (email, password) => {
  try {
    const credentials = {
      email,
      password,
      timestamp: new Date().toISOString()
    }
    localStorage.setItem(USER_CREDENTIALS_KEY, JSON.stringify(credentials))
  } catch (error) {
    console.error('Error storing user credentials:', error)
  }
}

// Get stored user credentials
export const getStoredCredentials = () => {
  try {
    const credentialsString = localStorage.getItem(USER_CREDENTIALS_KEY)
    return credentialsString ? JSON.parse(credentialsString) : null
  } catch (error) {
    console.error('Error reading user credentials:', error)
    return null
  }
}

// Clear stored credentials (optional, for complete cleanup)
export const clearStoredCredentials = () => {
  try {
    localStorage.removeItem(USER_CREDENTIALS_KEY)
  } catch (error) {
    console.error('Error clearing user credentials:', error)
  }
}

// Check if user is authenticated
export const isAuthenticated = () => {
  const authData = getStoredAuthData()
  return !!(authData.token && authData.user)
}

// Get auth token
export const getAuthToken = () => {
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

// Get user info
export const getUserInfo = () => {
  try {
    const userString = localStorage.getItem(USER_INFO_KEY)
    return userString ? JSON.parse(userString) : null
  } catch (error) {
    console.error('Error parsing user info:', error)
    return null
  }
}