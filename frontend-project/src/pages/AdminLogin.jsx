import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function AdminLogin() {
  const [username, setU] = useState('admin');
  const [password, setP] = useState('admin123');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { data } = await api.post('/auth/admin/login', { username, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      nav('/admin');
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Admin Sign In</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label">Username</label><input className="input" value={username} onChange={e=>setU(e.target.value)} required /></div>
          <div><label className="label">Password</label><input type="password" className="input" value={password} onChange={e=>setP(e.target.value)} required /></div>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn btn-gold w-full">Sign In</button>
        </form>
      </div>
    </div>
  );
}
