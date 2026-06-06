import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import '../styles/welcome.css'

const Welcome = () => {
  const navigate = useNavigate()

  return (
    <div className="mobile-container">
      <div className="welcome-page">
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome to PopX</h1>
          <p className="welcome-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>
        <div className="welcome-buttons">
          <Button onClick={() => navigate('/register')} variant="primary">
            Create Account
          </Button>
          <Button onClick={() => navigate('/login')} variant="secondary">
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Welcome
