import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import RegisterForm from '../components/RegisterForm'

const Register = () => {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return (
      <div className="container">
        <div className="card">
          <h2>Already Logged In</h2>
          <p>You are already logged in. Would you like to go to your dashboard?</p>
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div className="card" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1>Create Your Account</h1>
          <p style={{ color: '#666' }}>
            Join thousands of users who trust our authentication system
          </p>
        </div>
        
        <RegisterForm />
        
        <div className="card">
          <h3>Why Register?</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <div>
              <h4>🔐 Secure</h4>
              <p style={{ fontSize: '14px', color: '#666' }}>Your data is protected with industry-standard security</p>
            </div>
            <div>
              <h4>💾 Persistent</h4>
              <p style={{ fontSize: '14px', color: '#666' }}>Your session stays active across browser restarts</p>
            </div>
            <div>
              <h4>🚀 Fast</h4>
              <p style={{ fontSize: '14px', color: '#666' }}>Quick authentication with automatic login persistence</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register