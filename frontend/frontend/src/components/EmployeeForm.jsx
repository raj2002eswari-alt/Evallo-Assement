import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function EmployeeForm({ editing, onSaved }) {
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(()=>{
    if (editing) {
      setFirstName(editing.first_name || '');
      setLastName(editing.last_name || '');
      setEmail(editing.email || '');
    } else {
      setFirstName(''); setLastName(''); setEmail('');
    }
  }, [editing]);

  async function submit(e) {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/employees/${editing.id}`, { first_name, last_name, email, phone });
      } else {
        await api.post('/employees', { first_name, last_name, email, phone });
      }
      onSaved();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h4>{editing ? 'Edit' : 'Add'} Employee</h4>
      <input value={first_name} onChange={e=>setFirstName(e.target.value)} placeholder="First name" required />
      <input value={last_name} onChange={e=>setLastName(e.target.value)} placeholder="Last name" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" />
      <button>{editing ? 'Update' : 'Create'}</button>
    </form>
  );
}
