import React from 'react';
import './AppointmentsPage.css';

const AppointmentsPage = () => {
  return (
    <div className="appointments-page">
      <div className="appointments-content">
        <h1>Appointments</h1>
        <p>Manage and view all patient appointments.</p>
        <div className="appointments-list">
          <div className="appointment-card">
            <div className="appointment-time">09:00 AM</div>
            <div className="appointment-info">
              <h4>John Doe</h4>
              <p>General Checkup</p>
            </div>
            <span className="appointment-status confirmed">Confirmed</span>
          </div>
          <div className="appointment-card">
            <div className="appointment-time">10:30 AM</div>
            <div className="appointment-info">
              <h4>Jane Smith</h4>
              <p>Dental Cleaning</p>
            </div>
            <span className="appointment-status pending">Pending</span>
          </div>
          <div className="appointment-card">
            <div className="appointment-time">01:00 PM</div>
            <div className="appointment-info">
              <h4>Mike Johnson</h4>
              <p>Follow-up</p>
            </div>
            <span className="appointment-status completed">Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;