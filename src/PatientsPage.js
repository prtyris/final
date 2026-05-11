import React from 'react';
import './PatientsPage.css';

const PatientsPage = () => {
  const patients = [
    { id: 1, name: 'John Doe', age: 45, lastVisit: 'May 5, 2026', status: 'Active' },
    { id: 2, name: 'Jane Smith', age: 32, lastVisit: 'May 3, 2026', status: 'Active' },
    { id: 3, name: 'Mike Johnson', age: 58, lastVisit: 'Apr 28, 2026', status: 'Inactive' },
    { id: 4, name: 'Sarah Williams', age: 29, lastVisit: 'May 2, 2026', status: 'Active' },
  ];

  return (
    <div className="patients-page">
      <div className="patients-content">
        <h1>Patients</h1>
        <p>View and manage all patient records.</p>
        <div className="patients-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Last Visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>#{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.lastVisit}</td>
                  <td><span className={`status-badge ${patient.status.toLowerCase()}`}>{patient.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PatientsPage;