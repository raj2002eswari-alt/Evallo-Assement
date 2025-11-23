// frontend/src/pages/RegisterOrg.jsx
import React, { useState } from 'react';
import api from '../services/api';

export default function RegisterOrg({ onRegistered }) {
  const [orgName, setOrgName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { orgName, adminName: name, email, password });
      localStorage.setItem('token', res.data.token);
      onRegistered(res.data.user);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h3>Create Organisation & Admin</h3>
      <input placeholder="Org name" value={orgName} onChange={e=>setOrgName(e.target.value)} required />
      <input placeholder="Admin name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      <button>Create</button>
    </form>
  );
}
