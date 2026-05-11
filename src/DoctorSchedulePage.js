import React from 'react';
import './DoctorSchedulePage.css';

const DoctorSchedulePage = () => {
  const schedules = [
    { doctor: 'Dr. Carlo Bilbao', day: 'Monday', time: '9:00 AM - 5:00 PM', available: true },
    { doctor: 'Dr. Maria Santos', day: 'Tuesday', time: '10:00 AM - 6:00 PM', available: true },
    { doctor: 'Dr. John Reyes', day: 'Wednesday', time: '8:00 AM - 4:00 PM', available: false },
    { doctor: 'Dr. Anna Cruz', day: 'Thursday', time: '9:00 AM - 5:00 PM', available: true },
    { doctor: 'Dr. Paul Garcia', day: 'Friday', time: '10:00 AM - 6:00 PM', available: true },
  ];

  return (
    <div className="schedule-page">
      <div className="schedule-content">
        <h1>Doctor Schedule</h1>
        <p>View and manage doctor schedules.</p>
        <div className="schedule-grid">
          {schedules.map((schedule, index) => (
            <div key={index} className="schedule-card">
              <div className="schedule-doctor">
                <div className="doctor-avatar">{schedule.doctor.charAt(0)}</div>
                <div>
                  <h4>{schedule.doctor}</h4>
                  <p>{schedule.day}</p>
                </div>
              </div>
              <div className="schedule-time">{schedule.time}</div>
              <span className={`schedule-status ${schedule.available ? 'available' : 'unavailable'}`}>
                {schedule.available ? 'Available' : 'Unavailable'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorSchedulePage;