import React, { useState } from 'react'
import './inputField.css'

const InputField = ({ label, type = 'text', placeholder, value, onChange, required = false, name }) => {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = (e) => {
    setIsFocused(false)
    setHasValue(e.target.value !== '')
  }

  const handleChange = (e) => {
    setHasValue(e.target.value !== '')
    if (onChange) {
      onChange(e)
    }
  }

  return (
    <div className="input-field">
      <input
        type={type}
        name={name}
        className={`input ${isFocused || hasValue ? 'focused' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        required={required}
      />
      <label className={`input-label ${isFocused || hasValue ? 'focused' : ''}`}>
        {label} {required && <span className="required">*</span>}
      </label>
    </div>
  )
}

export default InputField
