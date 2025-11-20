import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { storeUserCredentials, getStoredCredentials } from '../utils/localStorage'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: true
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call for registration
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Store credentials for auto-login if rememberMe is checked
      if (formData.rememberMe) {
        storeUserCredentials(formData.email, formData.password)
      }

      // Mock registration success - create user data
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        role: 'user',
        createdAt: new Date().toISOString()
      }
      const mockToken = `mock-jwt-token-${Math.random().toString(36).substr(2, 9)}`

      // Store auth data in localStorage
      localStorage.setItem('auth_token', mockToken)
      localStorage.setItem('user_info', JSON.stringify(mockUser))

      // Show success message
      setErrors({ submit: 'Registration successful! You are being logged in...' })
      
      // Refresh the page to trigger auto-login with the new credentials
      setTimeout(() => {
        window.location.reload()
      }, 1500)

    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoFill = () => {
    setFormData({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      rememberMe: true
    })
  }

  const handleQuickRegister = (userType) => {
    const demoUsers = {
      personal: {
        name: 'Alex Johnson',
        email: 'alex@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      },
      business: {
        name: 'Tech Corp Inc',
        email: 'business@example.com',
        password: 'securepass123',
        confirmPassword: 'securepass123'
      },
      developer: {
        name: 'Dev Smith',
        email: 'dev@example.com',
        password: 'devpass123',
        confirmPassword: 'devpass123'
      }
    }

    setFormData(prev => ({
      ...prev,
      ...demoUsers[userType],
      rememberMe: true
    }))
  }

  // Check if there are stored credentials and pre-fill the form
  React.useEffect(() => {
    const storedCredentials = getStoredCredentials()
    if (storedCredentials) {
      setFormData(prev => ({
        ...prev,
        email: storedCredentials.email,
        rememberMe: true
      }))
    }
  }, [])

  return (
    <div className="card">
      <h2>Create Account</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Join our platform and start your journey today.
      </p>

      {/* Quick Register Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Quick register:</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            onClick={() => handleQuickRegister('personal')}
            style={{ 
              backgroundColor: '#e3f2fd', 
              color: '#1976d2',
              fontSize: '12px',
              padding: '8px 12px'
            }}
          >
            Personal Account
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => handleQuickRegister('business')}
            style={{ 
              backgroundColor: '#e8f5e8', 
              color: '#2e7d32',
              fontSize: '12px',
              padding: '8px 12px'
            }}
          >
            Business Account
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => handleQuickRegister('developer')}
            style={{ 
              backgroundColor: '#f3e5f5', 
              color: '#7b1fa2',
              fontSize: '12px',
              padding: '8px 12px'
            }}
          >
            Developer Account
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            disabled={isLoading}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            disabled={isLoading}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            disabled={isLoading}
          />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            className="form-input"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            disabled={isLoading}
          />
          {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
        </div>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={isLoading}
            />
            <span>Remember me and auto-login in the future</span>
          </label>
          <small style={{ color: '#666', display: 'block', marginTop: '4px' }}>
            {formData.rememberMe 
              ? 'Your credentials will be saved for automatic login even after logout' 
              : 'You will need to enter credentials manually each time'
            }
          </small>
        </div>

        {errors.submit && (
          <div className={errors.submit.includes('successful') ? 'success' : 'error'}>
            {errors.submit}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
          style={{ width: '100%', marginBottom: '12px' }}
        >
          {isLoading ? 'Creating Account...' : 'Create Account & Login'}
        </button>

        <button
          type="button"
          className="btn"
          onClick={handleDemoFill}
          disabled={isLoading}
          style={{ 
            width: '100%', 
            backgroundColor: '#6c757d', 
            color: 'white',
            marginBottom: '12px'
          }}
        >
          Fill Demo Data
        </button>
      </form>

      <div style={{ marginTop: '20px', textAlign: 'center', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <p style={{ margin: 0, color: '#666' }}>
          Already have an account?{' '}
          <a href="/" style={{ color: '#007bff', textDecoration: 'none', fontWeight: '500' }}>
            Sign in here
          </a>
        </p>
      </div>

      {/* Feature Highlights */}
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>🎉 Registration Benefits:</h4>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px', color: '#666' }}>
          <li>Automatic login after registration</li>
          <li>Credentials saved for future visits (even after logout)</li>
          <li>Persistent session across browser restarts</li>
          <li>Secure token-based authentication</li>
        </ul>
      </div>
    </div>
  )
}

export default RegisterForm