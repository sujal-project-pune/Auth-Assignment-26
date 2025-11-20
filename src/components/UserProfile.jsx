import React from 'react'
import { useAuth } from '../context/AuthContext'

const UserProfile = () => {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="card">
        <h3>User Profile</h3>
        <p>No user information available.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>User Profile</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div 
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#007bff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            marginRight: '16px'
          }}
        >
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>
        
        <div>
          <h4 style={{ margin: '0 0 4px 0' }}>{user.name}</h4>
          <p style={{ margin: 0, color: '#666' }}>{user.email}</p>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: '500' }}>User ID:</span>
          <span>{user.id}</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: '500' }}>Role:</span>
          <span style={{ 
            backgroundColor: '#e9ecef',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            textTransform: 'capitalize'
          }}>
            {user.role}
          </span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: '500' }}>Email Verified:</span>
          <span style={{ color: '#28a745' }}>✓ Verified</span>
        </div>
      </div>
    </div>
  )
}

export default UserProfile