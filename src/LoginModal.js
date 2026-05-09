import React, { useState } from 'react';
import './LoginModal.css';
import logo from './assets/logo.png';

const LoginModal = ({ onClose, onSwitchToSignup, onSwitchToAdminLogin, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: 'admin57@example.com',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation (you can replace with actual authentication)
    if (formData.email && formData.password) {
      console.log('Login attempted:', formData);
      // Call the login success callback
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      onClose();
    } else {
      setError('Please enter both email and password');
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  const handleCreateAccount = () => {
    onClose();
    if (onSwitchToSignup) onSwitchToSignup();
  };

  const handleAdminLogin = () => {
    onClose();
    if (onSwitchToAdminLogin) onSwitchToAdminLogin();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="login-modal-container">
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="login-card">
          <div className="login-header">
            <img src={logo} alt="FinalHealth Logo" className="login-logo" />
            <h1>FinalHealth</h1>
            <p>Welcome back! Please login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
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

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <div className="login-footer">
              <p>Don't have an account? <button type="button" onClick={handleCreateAccount} className="create-account-link">Create Account</button></p>
              <button type="button" onClick={handleAdminLogin} className="admin-login-link">Login as ADMIN</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;