import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const [f, setF] = useState({ fullName:'', email:'', phone:'', password:'' });
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const ch = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      await api.post('/auth/register', f);
      nav('/login');
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label">Full name</label><input className="input" name="fullName" value={f.fullName} onChange={ch} required /></div>
          <div><label className="label">Email</label><input type="email" className="input" name="email" value={f.email} onChange={ch} required /></div>
          <div><label className="label">Phone</label><input className="input" name="phone" value={f.phone} onChange={ch} /></div>
          <div><label className="label">Password</label><input type="password" className="input" name="password" value={f.password} onChange={ch} required /></div>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn btn-gold w-full">Register</button>
        </form>
        <p className="text-sm text-white/60 mt-4">Already have an account? <Link to="/login" className="text-gold">Login</Link></p>
      </div>
    </div>
  );
}
