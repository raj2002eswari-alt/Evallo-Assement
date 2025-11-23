// frontend/src/pages/Employees.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await api.get('/employees');
    setEmployees(res.data);
  }
  useEffect(()=>{ load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete?')) return;
    await api.delete(`/employees/${id}`);
    load();
  }

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeForm onSaved={()=>{setEditing(null); load();}} editing={editing} />
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.first_name} {emp.last_name} — {emp.email}
            <button onClick={()=>setEditing(emp)}>Edit</button>
            <button onClick={()=>remove(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
