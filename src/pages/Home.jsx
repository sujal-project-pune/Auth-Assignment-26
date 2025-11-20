import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoginForm from '../components/LoginForm'

const Home = () => {
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome to Global Authentication System</h1>
        <p>
          This is a demonstration of a global authentication system built with React, 
          featuring secure token storage, state persistence, and a clean architecture.
        </p>
        
        {isAuthenticated ? (
          <div>
            <div className="success" style={{ marginBottom: '16px' }}>
              ✅ Welcome back, {user?.name}! You are successfully logged in.
            </div>
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary">
              Create New Account
            </Link>
            <span style={{ color: '#666', alignSelf: 'center' }}>
              or login below
            </span>
          </div>
        )}
      </div>

      {!isAuthenticated && <LoginForm />}
    </div>
  )
}

export default Home