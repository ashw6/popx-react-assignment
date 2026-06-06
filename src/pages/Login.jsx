import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'
import '../styles/login.css'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.email || !formData.password) {
      alert('Please fill in all required fields')
      return
    }

    // Save email to localStorage (or update existing userData)
    const existingData = localStorage.getItem('userData')
    if (existingData) {
      const parsedData = JSON.parse(existingData)
      localStorage.setItem('userData', JSON.stringify({
        ...parsedData,
        email: formData.email
      }))
    } else {
      localStorage.setItem('userData', JSON.stringify({
        email: formData.email,
        fullName: 'Marry Doe'
      }))
    }

    navigate('/account')
  }

  const isFormValid = formData.email && formData.password

  return (
    <div className="mobile-container">
      <div className="login-page">
        <div className="login-header">
          <h1 className="login-title">Signin to your PopX account</h1>
          <p className="login-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          <div className="login-button">
            <Button 
              type="submit" 
              variant={isFormValid ? 'primary' : 'disabled'}
              disabled={!isFormValid}
            >
              Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
