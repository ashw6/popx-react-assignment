import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'
import '../styles/register.css'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: true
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
    if (!formData.fullName || !formData.phoneNumber || !formData.email || !formData.password) {
      alert('Please fill in all required fields')
      return
    }

    // Save user data to localStorage
    localStorage.setItem('userData', JSON.stringify({
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      companyName: formData.companyName,
      isAgency: formData.isAgency
    }))

    navigate('/account')
  }

  return (
    <div className="mobile-container">
      <div className="register-page">
        <div className="register-header">
          <h1 className="register-title">Create your<br />PopX account</h1>
        </div>
        
        <form className="register-form" onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            name="fullName"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          
          <InputField
            label="Phone number"
            name="phoneNumber"
            placeholder="Marry Doe"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
          
          <InputField
            label="Email address"
            name="email"
            type="email"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          <InputField
            label="Company name"
            name="companyName"
            placeholder="Marry Doe"
            value={formData.companyName}
            onChange={handleChange}
          />
          
          <div className="agency-section">
            <label className="agency-label">
              Are you an Agency? <span className="required">*</span>
            </label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={!formData.isAgency}
                  onChange={() => setFormData(prev => ({ ...prev, isAgency: false }))}
                />
                <span className="radio-text">No</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency}
                  onChange={() => setFormData(prev => ({ ...prev, isAgency: true }))}
                />
                <span className="radio-text">Yes</span>
              </label>
            </div>
          </div>
          
          <div className="register-button">
            <Button type="submit" variant="primary">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register
