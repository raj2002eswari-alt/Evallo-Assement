// frontend/src/pages/TeamForm.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function TeamForm({ editing, onSaved }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(()=> {
    if (editing) { setName(editing.name || ''); setDescription(editing.description || ''); }
    else { setName(''); setDescription(''); }
  }, [editing]);

  async function submit(e) {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/teams/${editing.id}`, { name, description });
      } else {
        await api.post('/teams', { name, description });
      }
      onSaved();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h4>{editing ? 'Edit' : 'New'} Team</h4>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Team name" required />
      <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
      <button>{editing ? 'Update' : 'Create'}</button>
    </form>
  );
}
