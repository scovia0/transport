import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
  const [email, setEmail] = useState('passenger@test.com');
  const [password, setPassword] = useState('pass123');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      nav('/schedules');
    } catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-white/60 text-sm mt-1">Sign in to book your next trip</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label">Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
          <div><label className="label">Password</label><input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn btn-gold w-full">Sign In</button>
        </form>
        <p className="text-sm text-white/60 mt-4">No account? <Link to="/register" className="text-gold">Register</Link></p>
        <p className="text-sm text-white/60 mt-2">Admin? <Link to="/admin/login" className="text-gold">Admin login</Link></p>
      </div>
    </div>
  );
}
