// frontend/src/pages/Teams.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TeamForm from '../components/TeamForm';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await api.get('/teams');
    setTeams(res.data);
  }
  useEffect(()=>{ load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete team?')) return;
    await api.delete(`/teams/${id}`);
    load();
  }

  return (
    <div>
      <h2>Teams</h2>
      <TeamForm onSaved={()=>{setEditing(null); load();}} editing={editing} />
      <ul>
        {teams.map(t => (
          <li key={t.id}>
            {t.name} ({t.employees?.length || 0})
            <button onClick={()=>setEditing(t)}>Edit</button>
            <button onClick={()=>remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
