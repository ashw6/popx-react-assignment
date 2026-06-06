import React, { useState, useEffect } from 'react'
import '../styles/account.css'

const AccountSettings = () => {
  const [userData, setUserData] = useState({
    fullName: 'Marry Doe',
    email: 'Marry@Gmail.Com'
  })

  useEffect(() => {
    // Load user data from localStorage
    const savedData = localStorage.getItem('userData')
    if (savedData) {
      const parsedData = JSON.parse(savedData)
      setUserData({
        fullName: parsedData.fullName || 'Marry Doe',
        email: parsedData.email || 'Marry@Gmail.Com'
      })
    }
  }, [])

  return (
    <div className="mobile-container">
      <div className="account-page">
        <div className="top-bar">
          <h1 className="top-bar-title">Account Settings</h1>
        </div>
        
        <div className="account-content">
          <div className="profile-section">
            <div className="profile-image-container">
              <div className="profile-image">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" 
                  alt="Profile" 
                  className="profile-img"
                />
              </div>
              <div className="camera-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="white"/>
                  <path d="M20 4H16.83L15.08 2.28C14.69 1.9 14.12 1.68 13.53 1.68H10.47C9.88 1.68 9.31 1.9 8.92 2.28L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="white"/>
                </svg>
              </div>
            </div>
            
            <h2 className="user-name">{userData.fullName}</h2>
            <p className="user-email">{userData.email}</p>
          </div>
          
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          
          <div className="divider"></div>
          
          <div className="empty-space"></div>
          
          <div className="bottom-divider"></div>
        </div>
      </div>
    </div>
  )
}

export default AccountSettings
