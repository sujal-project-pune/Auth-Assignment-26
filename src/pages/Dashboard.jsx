import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import UserProfile from '../components/UserProfile'
import LogoutButton from '../components/LogoutButton'

const Dashboard = () => {
  const { isAuthenticated, user, token, clearAllData } = useAuth()

  // Redirect to home if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleClearAllData = () => {
    if (window.confirm('This will clear ALL stored data including your saved credentials. You will need to enter your credentials manually next time. Continue?')) {
      clearAllData()
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your personal dashboard, {user?.name}!</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <LogoutButton />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <UserProfile />
        
        <div className="card">
          <h3>Authentication Status</h3>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: '500' }}>Status:</span>
              <span style={{ color: '#28a745' }}>✅ Authenticated</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: '500' }}>Token:</span>
              <span style={{ 
                backgroundColor: '#e9ecef',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}>
                {token ? `${token.substring(0, 15)}...` : 'No token'}
              </span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: '500' }}>Auto-login:</span>
              <span style={{ color: '#28a745' }}>✅ Enabled</span>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
            <button
              onClick={handleClearAllData}
              className="btn"
              style={{ 
                width: '100%', 
                backgroundColor: '#ffc107', 
                color: '#212529',
                fontSize: '14px'
              }}
            >
              Clear All Stored Data
            </button>
            <small style={{ display: 'block', marginTop: '8px', color: '#666', textAlign: 'center' }}>
              This will remove saved credentials and require manual login next time
            </small>
          </div>
        </div>
      </div>

      {/* Rest of the Dashboard component remains the same */}
    </div>
  )
}

export default Dashboard