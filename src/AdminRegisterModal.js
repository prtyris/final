import React, { useState } from 'react';
import './AdminRegisterModal.css';
import logo from './assets/logo.png';

const AdminRegisterModal = ({ onClose, onSwitchToAdminLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    employeeId: '',
    clinicName: '',
    position: '',
    clinicAddress: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Admin Registration submitted:', formData);
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="admin-register-modal-container">
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="admin-register-card">
          <div className="admin-register-header">
            <img src={logo} alt="FinalHealth Logo" className="admin-register-logo" />
            <h1>Admin Registration</h1>
            <p>Create your admin account</p>
          </div>

          <form onSubmit={handleSubmit} className="admin-register-form">
            {/* Row 1: Full Name, Email, Phone Number */}
            <div className="form-row">
              <div className="form-group">
                <label>Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
                <small>Your complete name</small>
              </div>

              <div className="form-group">
                <label>Email <span className="required">*</span></label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <small>This will be your admin login email</small>
              </div>

              <div className="form-group">
                <label>Phone Number <span className="required">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <small>For admin verification</small>
              </div>
            </div>

            {/* Row 2: Employee ID, Clinic Name, Position */}
            <div className="form-row">
              <div className="form-group">
                <label>Employee/Admin ID <span className="required">*</span></label>
                <input
                  type="text"
                  name="employeeId"
                  placeholder="Enter employee ID"
                  value={formData.employeeId}
                  onChange={handleChange}
                  required
                />
                <small>Your unique admin identifier</small>
              </div>

              <div className="form-group">
                <label>Clinic Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="clinicName"
                  placeholder="Enter clinic name"
                  value={formData.clinicName}
                  onChange={handleChange}
                  required
                />
                <small>Name of your clinic/medical center</small>
              </div>

              <div className="form-group">
                <label>Position <span className="required">*</span></label>
                <input
                  type="text"
                  name="position"
                  placeholder="Enter your position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
                <small>e.g., Clinic Manager, Head Doctor, Admin</small>
              </div>
            </div>

            {/* Row 3: Clinic Address (full width) */}
            <div className="form-row">
              <div className="form-group full-width">
                <label>Clinic Address <span className="required">*</span></label>
                <input
                  type="text"
                  name="clinicAddress"
                  placeholder="Enter clinic address"
                  value={formData.clinicAddress}
                  onChange={handleChange}
                  required
                />
                <small>Full address of your clinic</small>
              </div>
            </div>

            {/* Row 4: Password, Confirm Password */}
            <div className="form-row">
              <div className="form-group">
                <label>Password <span className="required">*</span></label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Confirm Password <span className="required">*</span></label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button type="button" className="toggle-password" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="admin-register-btn">
              Register as Admin
            </button>

            <div className="admin-register-footer">
              <p>Already have an admin account? <button type="button" onClick={onSwitchToAdminLogin} className="login-link-btn">Login here</button></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminRegisterModal;