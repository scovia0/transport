import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Book() {
  const { scheduleId } = useParams();
  const nav = useNavigate();
  const [schedule, setSchedule] = useState(null);
  const [seat, setSeat] = useState(1);
  const [method, setMethod] = useState('mtn_momo');
  const [done, setDone] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get('/schedules').then(({data}) => {
      setSchedule(data.find(x => x.id === Number(scheduleId)));
    });
  }, [scheduleId]);

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { data } = await api.post('/bookings', { scheduleId: Number(scheduleId), seatNumber: Number(seat), paymentMethod: method });
      setDone(data);
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  if (!schedule) return <div className="max-w-3xl mx-auto p-10 text-white/60">Loading...</div>;

  if (done) return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="card p-8 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-gold/20 text-gold flex items-center justify-center text-2xl">✓</div>
        <h1 className="text-2xl font-bold mt-4">Ticket Confirmed</h1>
        <p className="text-white/60 mt-1">Show this code at boarding</p>
        <div className="mt-6 p-4 bg-graphite rounded-lg border border-dashed border-gold/50">
          <div className="text-xs text-white/40">TICKET CODE</div>
          <div className="text-gold font-mono text-xl mt-1">{done.ticketCode}</div>
        </div>
        <p className="mt-4 text-white/70">Amount paid: <b className="text-gold">RWF {Number(done.amount).toLocaleString()}</b></p>
        <button onClick={()=>nav('/my-tickets')} className="btn btn-gold mt-6 w-full">View My Tickets</button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Book Your Seat</h1>
        <div className="mt-3 text-white/70">
          <div>{schedule.origin} → {schedule.destination}</div>
          <div className="text-sm">{new Date(schedule.departureTime).toLocaleString()}</div>
          <div className="text-gold mt-1 font-bold">RWF {Number(schedule.price).toLocaleString()}</div>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label">Seat number</label><input type="number" min="1" className="input" value={seat} onChange={e=>setSeat(e.target.value)} required /></div>
          <div>
            <label className="label">Payment method</label>
            <select className="input" value={method} onChange={e=>setMethod(e.target.value)}>
              <option value="mtn_momo">MTN Mobile Money</option>
              <option value="airtel_money">Airtel Money</option>
              <option value="card">Card</option>
              <option value="cash">Cash</option>
            </select>
          </div>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn btn-gold w-full">Pay & Confirm</button>
        </form>
      </div>
    </div>
  );
}
