import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function MyTickets() {
  const [list, setList] = useState([]);
  useEffect(()=>{ api.get('/bookings/mine').then(({data})=>setList(data)); }, []);
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold">My Tickets</h1>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {list.map(b => (
          <div key={b.id} className="card p-5">
            <div className="flex justify-between">
              <div>
                <div className="text-lg font-semibold">{b.origin} → {b.destination}</div>
                <div className="text-sm text-white/60">{new Date(b.departureTime).toLocaleString()}</div>
                <div className="text-sm text-white/60">Bus {b.plateNumber} · Seat {b.seatNumber}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded h-fit ${b.status==='confirmed'?'bg-gold/20 text-gold':'bg-white/10'}`}>{b.status}</span>
            </div>
            <div className="mt-4 p-3 bg-graphite rounded border border-dashed border-gold/40">
              <div className="text-xs text-white/40">TICKET CODE</div>
              <div className="text-gold font-mono">{b.ticketCode}</div>
            </div>
          </div>
        ))}
        {list.length===0 && <p className="text-white/50">No tickets yet.</p>}
      </div>
    </div>
  );
}
