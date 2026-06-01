import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Schedules() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ origin:'', destination:'', date:'' });

  const load = async () => {
    const params = {};
    if (f.origin) params.origin = f.origin;
    if (f.destination) params.destination = f.destination;
    if (f.date) params.date = f.date;
    const { data } = await api.get('/schedules', { params });
    setList(data);
  };
  useEffect(()=>{ load(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold">Available Buses</h1>
      <p className="text-white/60 mt-1">Search routes and pick a departure.</p>

      <div className="card p-4 mt-6 grid md:grid-cols-4 gap-3">
        <input className="input" placeholder="Origin (e.g. Kigali)" value={f.origin} onChange={e=>setF({...f,origin:e.target.value})} />
        <input className="input" placeholder="Destination" value={f.destination} onChange={e=>setF({...f,destination:e.target.value})} />
        <input type="date" className="input" value={f.date} onChange={e=>setF({...f,date:e.target.value})} />
        <button onClick={load} className="btn btn-gold">Search</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {list.map(s => (
          <div key={s.id} className="card p-5 flex justify-between items-center">
            <div>
              <div className="text-lg font-semibold">{s.origin} → {s.destination}</div>
              <div className="text-sm text-white/60 mt-1">Bus {s.plateNumber} · {s.model}</div>
              <div className="text-sm text-white/60">Departs: {new Date(s.departureTime).toLocaleString()}</div>
              <div className="text-sm text-white/60">Seats left: {s.availableSeats}</div>
            </div>
            <div className="text-right">
              <div className="text-gold text-xl font-bold">RWF {Number(s.price).toLocaleString()}</div>
              <Link to={`/book/${s.id}`} className="btn btn-gold mt-3 inline-block">Book</Link>
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="text-white/50">No schedules found.</p>}
      </div>
    </div>
  );
}
