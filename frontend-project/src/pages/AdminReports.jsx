import { useState } from 'react';
import api from '../api/axios';
export default function AdminReports() {
  const [type,setType]=useState('payments'); const [period,setPeriod]=useState('daily');
  const [from,setFrom]=useState(''); const [to,setTo]=useState('');
  const [rows,setRows]=useState([]);

  const run=async()=>{
    if(from && to) {
      const {data}=await api.get('/reports/payments',{params:{from,to}}); setRows(data);
    } else {
      const {data}=await api.get(`/reports/${type}/${period}`); setRows(data);
    }
  };

  const total = rows.reduce((s,r)=>s+Number(r.amount||0),0);

  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">Reports</h1>
    <div className="card p-4 mt-6 grid md:grid-cols-6 gap-3">
      <select className="input" value={type} onChange={e=>setType(e.target.value)}>
        <option value="payments">Payments</option><option value="bookings">Bookings</option>
      </select>
      <select className="input" value={period} onChange={e=>setPeriod(e.target.value)}>
        <option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option>
      </select>
      <input type="date" className="input" value={from} onChange={e=>setFrom(e.target.value)}/>
      <input type="date" className="input" value={to} onChange={e=>setTo(e.target.value)}/>
      <button onClick={run} className="btn btn-gold">Generate</button>
      <button onClick={()=>window.print()} className="btn btn-ghost">Print</button>
    </div>

    <div className="card mt-6 overflow-x-auto"><table className="w-full text-sm">
      <thead><tr>
        {type==='payments' && <>
          <th className="table-th">Passenger</th><th className="table-th">Route</th><th className="table-th">Amount</th><th className="table-th">Method</th><th className="table-th">Status</th><th className="table-th">Paid At</th>
        </>}
        {type==='bookings' && <>
          <th className="table-th">Passenger</th><th className="table-th">Route</th><th className="table-th">Departure</th><th className="table-th">Seat</th><th className="table-th">Status</th><th className="table-th">Booked</th>
        </>}
      </tr></thead>
      <tbody>{rows.map(r=>(<tr key={r.id}>
        {type==='payments' && <>
          <td className="table-td">{r.fullName}</td><td className="table-td">{r.origin}→{r.destination}</td>
          <td className="table-td text-gold">RWF {Number(r.amount).toLocaleString()}</td>
          <td className="table-td">{r.method}</td><td className="table-td">{r.paymentStatus}</td>
          <td className="table-td">{new Date(r.paidAt).toLocaleString()}</td>
        </>}
        {type==='bookings' && <>
          <td className="table-td">{r.fullName}</td><td className="table-td">{r.origin}→{r.destination}</td>
          <td className="table-td">{new Date(r.departureTime).toLocaleString()}</td>
          <td className="table-td">{r.seatNumber}</td><td className="table-td">{r.status}</td>
          <td className="table-td">{new Date(r.bookingDate).toLocaleString()}</td>
        </>}
      </tr>))}</tbody>
      {type==='payments' && rows.length>0 && <tfoot><tr><td className="table-td font-bold" colSpan={2}>Total</td><td className="table-td text-gold font-bold">RWF {total.toLocaleString()}</td><td colSpan={3}></td></tr></tfoot>}
    </table></div>
  </div>);
}
