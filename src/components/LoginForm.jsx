import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getStoredCredentials } from '../utils/localStorage'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState({})
  const { login, isLoading, error: authError, isAuthenticated, isAutoLogging } = useAuth()

  // Check for stored credentials on component mount
  useEffect(() => {
    const storedCredentials = getStoredCredentials()
    if (storedCredentials) {
      setEmail(storedCredentials.email)
      setPassword(storedCredentials.password)
      setRememberMe(true)
    }
  }, [])

  // Clear form when authentication state changes
  useEffect(() => {
    if (isAuthenticated) {
      setEmail('')
      setPassword('')
      setErrors({})
    }
  }, [isAuthenticated])

  const validateForm = () => {
    const newErrors = {}

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // In the LoginForm component, update the login function:

const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (!validateForm()) {
    return
  }

  const result = await login(email, password, rememberMe)
  
  if (!result.success) {
    // Check if this might be a registered user with different credentials
    const storedCredentials = getStoredCredentials()
    if (storedCredentials && storedCredentials.email === email) {
      setErrors({ submit: 'Password seems incorrect. Try the password you used during registration.' })
    } else {
      setErrors({ submit: result.error })
    }
  }
}

  const handleDemoLogin = () => {
    setEmail('user@example.com')
    setPassword('password')
    setRememberMe(true)
  }

  return (
    <div className="card">
      <h2>Login</h2>
      
      {isAutoLogging && (
        <div className="success" style={{ marginBottom: '16px' }}>
          🔄 Auto-logging in with saved credentials...
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            disabled={isLoading || isAutoLogging}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            disabled={isLoading || isAutoLogging}
          />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading || isAutoLogging}
            />
            <span>Remember me</span>
          </label>
          <small style={{ color: '#666', display: 'block', marginTop: '4px' }}>
            {rememberMe 
              ? 'Your credentials will be saved for auto-login' 
              : 'You will need to enter credentials next time'
            }
          </small>
        </div>

        {(errors.submit || authError) && (
          <div className="error">{errors.submit || authError}</div>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || isAutoLogging}
          style={{ width: '100%', marginBottom: '12px' }}
        >
          {isLoading ? 'Logging in...' : isAutoLogging ? 'Auto-logging in...' : 'Login'}
        </button>

        <button
          type="button"
          className="btn"
          onClick={handleDemoLogin}
          disabled={isLoading || isAutoLogging}
          style={{ 
            width: '100%', 
            backgroundColor: '#6c757d', 
            color: 'white' 
          }}
        >
          Use Demo Credentials
        </button>
      </form>

      <div style={{ marginTop: '16px', fontSize: '14px', color: '#666' }}>
        <p><strong>Demo Credentials:</strong></p>
        <p>Email: user@example.com</p>
        <p>Password: password</p>
      </div>

      <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
          <strong>Auto-login feature:</strong> When "Remember me" is checked, your credentials 
          are stored securely and you'll be automatically logged in on future visits.
        </p>
      </div>
    </div>
  )
}

export default LoginForm