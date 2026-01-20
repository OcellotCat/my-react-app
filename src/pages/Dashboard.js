import React from 'react';

function Dashboard({ userEmail, onLogout }) {
  return (
    <div className="app">
      <div className="auth-card">
        <h1 className="title">Welcome, {userEmail}!</h1>
        <p>You are now logged in.</p>
        <button className="primary-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
