import React from 'react'
import { useAuth } from '../context/AuthContext'

const LogoutButton = ({ className = '' }) => {
  const { logout, isLoading } = useAuth()

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout()
    }
  }

  return (
    <button
      className={`btn btn-danger ${className}`}
      onClick={handleLogout}
      disabled={isLoading}
    >
      {isLoading ? 'Logging out...' : 'Logout'}
    </button>
  )
}

// Make sure this is a default export
export default LogoutButton