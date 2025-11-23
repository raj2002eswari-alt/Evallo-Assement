// frontend/src/App.js
import React, { useState } from 'react';
import RegisterOrg from './pages/RegisterOrg';

function App() {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  function handleLogout(){
    localStorage.removeItem('token');
  }

  if (!token && !user) {
    return (
      <div>
        <h1>HRMS</h1>
        <div style={{display:'flex',gap:20}}>
          <RegisterOrg onRegistered={setUser} />
          <Login onLoggedIn={setUser} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <header style={{display:'flex',justifyContent:'space-between',padding:10}}>
        <div>HRMS</div>
        <div>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <main style={{padding:10}}>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;

