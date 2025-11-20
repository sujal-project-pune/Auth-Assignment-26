import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { 
  getStoredAuthData, 
  setStoredAuthData, 
  clearStoredAuthData,
  getStoredCredentials,
  storeUserCredentials
} from '../utils/localStorage'

// Action types
const ACTION_TYPES = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  RESTORE_SESSION: 'RESTORE_SESSION',
  AUTO_LOGIN_START: 'AUTO_LOGIN_START',
  AUTO_LOGIN_SUCCESS: 'AUTO_LOGIN_SUCCESS',
  AUTO_LOGIN_FAILURE: 'AUTO_LOGIN_FAILURE'
}

// Initial state
const initialState = {
  user: null,
  token: null,
  isLoading: false,
  isAutoLogging: false,
  error: null,
  isAuthenticated: false,
  storedCredentials: null
}

// Reducer function
const authReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.LOGIN_START:
      return {
        ...state,
        isLoading: true,
        error: null
      }
    
    case ACTION_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null
      }
    
    case ACTION_TYPES.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        user: null,
        token: null,
        isAuthenticated: false,
        error: action.payload
      }
    
    case ACTION_TYPES.LOGOUT:
      return {
        ...initialState,
        storedCredentials: state.storedCredentials // Keep credentials even after logout
      }
    
    case ACTION_TYPES.RESTORE_SESSION:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true
      }
    
    case ACTION_TYPES.AUTO_LOGIN_START:
      return {
        ...state,
        isAutoLogging: true,
        error: null
      }
    
    case ACTION_TYPES.AUTO_LOGIN_SUCCESS:
      return {
        ...state,
        isAutoLogging: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null
      }
    
    case ACTION_TYPES.AUTO_LOGIN_FAILURE:
      return {
        ...state,
        isAutoLogging: false,
        error: action.payload
      }
    
    default:
      return state
  }
}

// Create context
const AuthContext = createContext()

// Auth Provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Auto-login function
  const autoLogin = async (email, password) => {
    dispatch({ type: ACTION_TYPES.AUTO_LOGIN_START })

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))

      // For demo purposes: Accept ANY email/password combination as valid
      // In a real app, this would validate against specific credentials
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0], // Use email prefix as name
        email: email,
        role: 'user',
        registeredAt: new Date().toISOString()
      }
      const mockToken = `mock-jwt-token-${Math.random().toString(36).substr(2, 9)}`

      const authData = {
        user: mockUser,
        token: mockToken
      }

      // Store in localStorage
      setStoredAuthData(authData)

      dispatch({
        type: ACTION_TYPES.AUTO_LOGIN_SUCCESS,
        payload: authData
      })

      return { success: true }
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.AUTO_LOGIN_FAILURE,
        payload: error.message
      })
      return { success: false, error: error.message }
    }
  }

  // Check for existing authentication and stored credentials on app start
  useEffect(() => {
    const storedAuthData = getStoredAuthData()
    const storedCredentials = getStoredCredentials()

    if (storedAuthData.token && storedAuthData.user) {
      // Restore existing session
      dispatch({
        type: ACTION_TYPES.RESTORE_SESSION,
        payload: storedAuthData
      })
    } else if (storedCredentials) {
      // Try auto-login with stored credentials
      autoLogin(storedCredentials.email, storedCredentials.password)
    }
  }, [])

  // Login function - now handles any email/password combination for demo purposes
  const login = async (email, password, rememberMe = true) => {
    dispatch({ type: ACTION_TYPES.LOGIN_START })

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // For demo purposes: Accept ANY email/password combination as valid
      // In a real app, this would validate against your backend
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0], // Use email prefix as name
        email: email,
        role: 'user',
        registeredAt: new Date().toISOString()
      }
      const mockToken = `mock-jwt-token-${Math.random().toString(36).substr(2, 9)}`

      const authData = {
        user: mockUser,
        token: mockToken
      }

      // Store in localStorage
      setStoredAuthData(authData)

      // Store credentials for auto-login if rememberMe is true
      if (rememberMe) {
        storeUserCredentials(email, password)
      }

      dispatch({
        type: ACTION_TYPES.LOGIN_SUCCESS,
        payload: authData
      })

      return { success: true }
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.LOGIN_FAILURE,
        payload: error.message
      })
      return { success: false, error: error.message }
    }
  }

  // Logout function - clears auth data but keeps credentials
  const logout = () => {
    clearStoredAuthData()
    // Note: We DON'T clear stored credentials here to allow auto-login
    dispatch({ type: ACTION_TYPES.LOGOUT })
  }

  // Clear all data including credentials (for complete logout)
  const clearAllData = () => {
    clearStoredAuthData()
    localStorage.removeItem('user_credentials')
    dispatch({ type: ACTION_TYPES.LOGOUT })
  }

  const value = {
    ...state,
    login,
    logout,
    clearAllData,
    autoLogin
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext