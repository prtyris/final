import React, { useState, useEffect, useRef } from 'react';
import './ProfilePage.css';
import logo from './assets/logo.png';
import Sidebar from './Sidebar';

const ProfilePage = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [activeSection, setActiveSection] = useState('overview');
  const [profileData, setProfileData] = useState({
    fullName: 'N/A',
    email: 'N/A',
    phone: 'N/A',
    clinicName: 'Network Clinics and DDS',
    position: 'N/A',
    bio: '',
    location: 'Davao City, Philippines',
    joinDate: new Date().toLocaleDateString(),
    profilePicture: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');
  const [showPasswordChanged, setShowPasswordChanged] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [activityHistory, setActivityHistory] = useState([
    { id: 1, action: 'Password Changed', timestamp: 'January 25, 2026 at 2:30 PM', status: 'success', icon: 'lock' },
    { id: 2, action: 'Login from new device', timestamp: 'January 15, 2026 at 9:20 AM', status: 'info', icon: 'device' },
    { id: 3, action: 'Two-factor enabled', timestamp: 'January 10, 2026 at 3:15 PM', status: 'success', icon: 'shield' }
  ]);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfileData(parsed);
      if (parsed.profilePicture) {
        setPreviewImage(parsed.profilePicture);
      }
    }
  }, []);

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg' || file.type === 'image/gif' || file.type === 'image/webp')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setPreviewImage(imageData);
        setProfileData({
          ...profileData,
          profilePicture: imageData
        });
        
        const newActivity = {
          id: activityHistory.length + 1,
          action: 'Profile Picture Updated',
          timestamp: new Date().toLocaleString(),
          status: 'success',
          icon: 'camera'
        };
        setActivityHistory([newActivity, ...activityHistory]);
        
        const updatedProfile = { ...profileData, profilePicture: imageData };
        localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
        
        setShowUploadModal(false);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file (JPEG, PNG, GIF, WEBP)');
    }
  };

  const handleCameraCapture = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setPreviewImage(imageData);
        setProfileData({
          ...profileData,
          profilePicture: imageData
        });
        
        const newActivity = {
          id: activityHistory.length + 1,
          action: 'Profile Picture Updated (Camera)',
          timestamp: new Date().toLocaleString(),
          status: 'success',
          icon: 'camera'
        };
        setActivityHistory([newActivity, ...activityHistory]);
        
        const updatedProfile = { ...profileData, profilePicture: imageData };
        localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
        
        setShowUploadModal(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    alert('Profile saved successfully!');
  };

  const checkPasswordStrength = (password) => {
    let strength = '';
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score >= 4) strength = 'Strong';
    else if (score >= 2) strength = 'Medium';
    else if (score > 0) strength = 'Weak';
    else strength = 'NONE';
    setPasswordStrength(strength);
  };

  const handlePasswordChange = (e) => {
    setNewPassword(e.target.value);
    checkPasswordStrength(e.target.value);
  };

  const handleUpdatePassword = () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (passwordStrength === 'Weak' || passwordStrength === 'NONE') {
      alert('Please choose a stronger password!');
      return;
    }
    const newActivity = {
      id: activityHistory.length + 1,
      action: 'Password Changed',
      timestamp: new Date().toLocaleString(),
      status: 'success',
      icon: 'lock'
    };
    setActivityHistory([newActivity, ...activityHistory]);
    setShowPasswordChanged(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setShowPasswordChanged(false), 3000);
    alert('Password updated successfully!');
  };

  const getStrengthColor = () => {
    switch(passwordStrength) {
      case 'Strong': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Weak': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  const getActivityIcon = (icon) => {
    switch(icon) {
      case 'lock':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        );
      case 'device':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
            <line x1="7" y1="2" x2="7" y2="22"/>
            <line x1="17" y1="2" x2="17" y2="22"/>
          </svg>
        );
      case 'shield':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        );
      case 'camera':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
    }
  };

  // Upload Modal Component
  const UploadModal = () => (
    <div className="upload-modal-overlay" onClick={() => setShowUploadModal(false)}>
      <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
        <div className="upload-modal-header">
          <h3>Update Profile Picture</h3>
          <button className="close-modal" onClick={() => setShowUploadModal(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="upload-modal-body">
          <p>Choose a new image for your profile</p>
          <div className="upload-options">
            <button className="upload-option-btn" onClick={() => fileInputRef.current.click()}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
              <span>Browse Files</span>
            </button>
            <button className="upload-option-btn" onClick={() => cameraInputRef.current.click()}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
                <rect x="2" y="3" width="20" height="14" rx="2"/>
              </svg>
              <span>Take Photo (Camera)</span>
            </button>
          </div>
          <p className="upload-hint">Supports JPG, PNG, GIF, WebP (Max 5MB)</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="profile-page">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={onLogout} />

      <main className="profile-main">
        <div className="profile-container">
          {/* Profile Header */}
          <div className="profile-header">
            <div className="profile-header-content">
              <div className="profile-avatar-section">
                <div className="profile-avatar">
                  {previewImage ? (
                    <img src={previewImage} alt="Profile" />
                  ) : (
                    <div className="avatar-placeholder">
                      {profileData.fullName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <button className="edit-avatar" onClick={() => setShowUploadModal(true)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"/>
                      <polygon points="18 2 22 6 12 16 8 16 8 12 18 2"/>
                    </svg>
                  </button>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/jpeg,image/png,image/jpg,image/gif,image/webp" 
                  onChange={handleImageUpload} 
                />
                <input 
                  type="file" 
                  ref={cameraInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/jpeg,image/png,image/jpg" 
                  capture="environment"
                  onChange={handleCameraCapture} 
                />
                {showUploadModal && <UploadModal />}
              </div>
              <div className="profile-info">
                <div className="profile-name-status">
                  <h1>{profileData.fullName}</h1>
                  <span className="active-status">
                    <span className="status-dot"></span>
                    Active Now
                  </span>
                </div>
                <p className="profile-welcome">Welcome to your profile dashboard. Manage your personal information, security settings, and track your activity history.</p>
                <div className="profile-badges">
                  <span className="badge premium">Premium Member</span>
                  <span className="badge verified">Verified Account</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="profile-tabs">
            <button className={`tab ${activeSection === 'overview' ? 'active' : ''}`} onClick={() => setActiveSection('overview')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              Personal Information
            </button>
            <button className={`tab ${activeSection === 'password' ? 'active' : ''}`} onClick={() => setActiveSection('password')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Change Password
            </button>
            <button className={`tab ${activeSection === 'activity' ? 'active' : ''}`} onClick={() => setActiveSection('activity')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9-4-18-3 9H2"/>
              </svg>
              Activity History
            </button>
          </div>

          {/* Overview Section */}
          {activeSection === 'overview' && (
            <div className="overview-section">
              <div className="personal-info-card">
                <h3>Personal Information</h3>
                <div className="info-grid">
                  <div className="info-field">
                    <label>Full Name</label>
                    <input type="text" name="fullName" value={profileData.fullName} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field">
                    <label>Email Address</label>
                    <input type="email" name="email" value={profileData.email} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" value={profileData.phone} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field">
                    <label>Clinic Name</label>
                    <input type="text" name="clinicName" value={profileData.clinicName} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field">
                    <label>Position</label>
                    <input type="text" name="position" value={profileData.position} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field">
                    <label>Location</label>
                    <input type="text" name="location" value={profileData.location} onChange={handleProfileChange} />
                  </div>
                  <div className="info-field full-width">
                    <label>Bio</label>
                    <textarea name="bio" value={profileData.bio} onChange={handleProfileChange} rows="3" placeholder="Tell us about yourself..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="save-btn" onClick={handleSaveProfile}>Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {/* Change Password Section */}
          {activeSection === 'password' && (
            <div className="password-section">
              <div className="password-card">
                <h3>Change Password</h3>
                
                <div className="password-field">
                  <label>Current Password</label>
                  <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Enter your current password" />
                  <small>Enter your current password to verify your identity</small>
                </div>

                <div className="password-field">
                  <label>New Password</label>
                  <input type="password" value={newPassword} onChange={handlePasswordChange} placeholder="Create a strong new password" />
                  <div className="password-strength">
                    <span>Password Strength: </span>
                    <span className="strength-value" style={{ color: getStrengthColor() }}>{passwordStrength || 'NONE'}</span>
                  </div>
                </div>

                <div className="password-requirements">
                  <h4>Password Requirements:</h4>
                  <ul>
                    <li>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      At least 8 characters
                    </li>
                    <li>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      One uppercase letter
                    </li>
                    <li>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      One lowercase letter
                    </li>
                    <li>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      One number
                    </li>
                  </ul>
                </div>

                <div className="password-field">
                  <label>Confirm New Password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your new password" />
                  <small>Must match the new password exactly</small>
                </div>

                {showPasswordChanged && (
                  <div className="password-success">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Password changed successfully!
                  </div>
                )}

                <div className="form-actions">
                  <button className="clear-btn">Clear All</button>
                  <button className="update-btn" onClick={handleUpdatePassword}>Update Password</button>
                </div>
              </div>

              <div className="security-activity-card">
                <h3>Security Activity</h3>
                <div className="activity-list">
                  {activityHistory.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-icon">{getActivityIcon(activity.icon)}</div>
                      <div className="activity-details">
                        <div className="activity-action">{activity.action}</div>
                        <div className="activity-time">{activity.timestamp}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="security-tips-card">
                <h3>Security Tips</h3>
                <ul>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Use a unique password for this account
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Avoid using personal information in passwords
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Consider using a password manager
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Enable two-factor authentication for added security
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Activity History Section */}
          {activeSection === 'activity' && (
            <div className="activity-section">
              <div className="activity-stats">
                <div className="stat-box">
                  <div className="stat-number">{activityHistory.length}</div>
                  <div className="stat-label">Total Activities</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">0</div>
                  <div className="stat-label">Today's Activities</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">0</div>
                  <div className="stat-label">Your Activities</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">{activityHistory.filter(a => a.status === 'success').length}</div>
                  <div className="stat-label">Successful</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">0</div>
                  <div className="stat-label">Warnings</div>
                </div>
              </div>

              <div className="filter-section">
                <h4>Filter Activities</h4>
                <div className="filter-grid">
                  <input type="text" placeholder="Search user..." />
                  <input type="text" placeholder="Enter log ID..." />
                  <select>
                    <option>Filter by action...</option>
                    <option>Password Changed</option>
                    <option>Login from new device</option>
                    <option>Two-factor enabled</option>
                  </select>
                  <input type="text" placeholder="mm/dd/yyyy" />
                </div>
                <div className="filter-stats">
                  <span>{activityHistory.length} activities found</span>
                  <div className="filter-buttons">
                    <button className="reset-btn">Reset Filters</button>
                    <button className="export-btn">Export Excel</button>
                  </div>
                </div>
              </div>

              <div className="activity-table">
                <table>
                  <thead>
                    <tr>
                      <th>SELECT</th>
                      <th>LOG ID</th>
                      <th>USER</th>
                      <th>ACTION</th>
                      <th>TABLE AFFECTED</th>
                      <th>RECORD ID</th>
                      <th>TIMESTAMP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activityHistory.map((activity, idx) => (
                      <tr key={activity.id}>
                        <td><input type="checkbox" /></td>
                        <td>#{activity.id}0{activity.id}8</td>
                        <td>{profileData.fullName}</td>
                        <td>{activity.action.toUpperCase()}</td>
                        <td>users</td>
                        <td>ID: {activity.id}5</td>
                        <td>{activity.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pagination">
                <span>Showing 1 to {activityHistory.length} of {activityHistory.length} activities</span>
                <div className="page-controls">
                  <button className="page-btn active">1</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;