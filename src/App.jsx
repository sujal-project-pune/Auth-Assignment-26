import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import LogoutButton from './components/LogoutButton'

// Navigation Component
const Navigation = () => {
  const { isAuthenticated, user } = useAuth()

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div>
          <h2 style={{ margin: 0 }}>Auth System</h2>
        </div>
        
        <div className="nav-links">
          <a href="/" className="nav-link">Home</a>
          
          {isAuthenticated ? (
            <>
              <a href="/dashboard" className="nav-link">Dashboard</a>
              <span style={{ color: '#666' }}>Hello, {user?.name}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <a href="/register" className="nav-link">Register</a>
              <span style={{ color: '#666' }}>Please login</span>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/" replace />
}

function App() {
  return (
    <div>
      <Navigation />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App