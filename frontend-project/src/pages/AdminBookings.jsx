import { useEffect, useState } from 'react';
import api from '../api/axios';
export default function AdminBookings() {
  const [list,setList]=useState([]);
  const load=async()=>setList((await api.get('/bookings')).data);
  useEffect(()=>{load();},[]);
  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">All Bookings</h1>
    <div className="card mt-6 overflow-x-auto"><table className="w-full text-sm">
      <thead><tr><th className="table-th">Passenger</th><th className="table-th">Route</th><th className="table-th">Departure</th><th className="table-th">Bus</th><th className="table-th">Seat</th><th className="table-th">Ticket</th><th className="table-th">Status</th><th className="table-th"></th></tr></thead>
      <tbody>{list.map(b=>(<tr key={b.id}>
        <td className="table-td">{b.passengerName}</td>
        <td className="table-td">{b.origin}→{b.destination}</td>
        <td className="table-td">{new Date(b.departureTime).toLocaleString()}</td>
        <td className="table-td">{b.plateNumber}</td>
        <td className="table-td">{b.seatNumber}</td>
        <td className="table-td font-mono text-gold">{b.ticketCode}</td>
        <td className="table-td">{b.status}</td>
        <td className="table-td"><button className="text-red-400" onClick={async()=>{await api.delete('/bookings/'+b.id);load();}}>Delete</button></td>
      </tr>))}</tbody></table></div>
  </div>);
}
