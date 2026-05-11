import React from 'react';
import './DashboardPage.css';

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-content">
        <h1>Dashboard</h1>
        <p>Welcome to your clinic dashboard. Here you can view key metrics and statistics.</p>
        <div className="dashboard-stats">
          <div className="stat-card-dashboard">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <span className="stat-value">156</span>
              <span className="stat-label">Total Patients</span>
            </div>
          </div>
          <div className="stat-card-dashboard">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <span className="stat-value">24</span>
              <span className="stat-label">Today's Appointments</span>
            </div>
          </div>
          <div className="stat-card-dashboard">
            <div className="stat-icon">👨‍⚕️</div>
            <div className="stat-info">
              <span className="stat-value">8</span>
              <span className="stat-label">Available Doctors</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;