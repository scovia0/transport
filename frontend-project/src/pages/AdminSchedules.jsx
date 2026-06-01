import { useEffect, useState } from 'react';
import api from '../api/axios';
export default function AdminSchedules() {
  const [list,setList]=useState([]); const [buses,setBuses]=useState([]); const [routes,setRoutes]=useState([]);
  const [f,setF]=useState({busId:'',routeId:'',departureTime:'',arrivalTime:'',availableSeats:''}); const [edit,setEdit]=useState(null);
  const load=async()=>{ setList((await api.get('/schedules')).data); setBuses((await api.get('/buses')).data); setRoutes((await api.get('/routes')).data); };
  useEffect(()=>{load();},[]);
  const save=async(e)=>{e.preventDefault();
    if(edit) await api.put('/schedules/'+edit,f); else await api.post('/schedules',f);
    setF({busId:'',routeId:'',departureTime:'',arrivalTime:'',availableSeats:''}); setEdit(null); load();
  };
  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">Schedules</h1>
    <form onSubmit={save} className="card p-4 mt-6 grid md:grid-cols-6 gap-3">
      <select className="input" value={f.busId} onChange={e=>setF({...f,busId:e.target.value})} required><option value="">Bus</option>{buses.map(b=><option key={b.id} value={b.id}>{b.plateNumber}</option>)}</select>
      <select className="input" value={f.routeId} onChange={e=>setF({...f,routeId:e.target.value})} required><option value="">Route</option>{routes.map(r=><option key={r.id} value={r.id}>{r.origin}→{r.destination}</option>)}</select>
      <input type="datetime-local" className="input" value={f.departureTime} onChange={e=>setF({...f,departureTime:e.target.value})} required/>
      <input type="datetime-local" className="input" value={f.arrivalTime} onChange={e=>setF({...f,arrivalTime:e.target.value})} required/>
      <input type="number" className="input" placeholder="Seats" value={f.availableSeats} onChange={e=>setF({...f,availableSeats:e.target.value})} required/>
      <button className="btn btn-gold">{edit?'Update':'Add'}</button>
    </form>
    <div className="card mt-6 overflow-x-auto"><table className="w-full text-sm">
      <thead><tr><th className="table-th">Bus</th><th className="table-th">Route</th><th className="table-th">Departure</th><th className="table-th">Arrival</th><th className="table-th">Seats</th><th className="table-th">Actions</th></tr></thead>
      <tbody>{list.map(s=>(<tr key={s.id}>
        <td className="table-td">{s.plateNumber}</td><td className="table-td">{s.origin}→{s.destination}</td>
        <td className="table-td">{new Date(s.departureTime).toLocaleString()}</td><td className="table-td">{new Date(s.arrivalTime).toLocaleString()}</td>
        <td className="table-td">{s.availableSeats}</td>
        <td className="table-td space-x-2">
          <button className="text-gold" onClick={()=>{setEdit(s.id);setF({busId:s.busId,routeId:s.routeId,departureTime:s.departureTime.slice(0,16),arrivalTime:s.arrivalTime.slice(0,16),availableSeats:s.availableSeats});}}>Edit</button>
          <button className="text-red-400" onClick={async()=>{await api.delete('/schedules/'+s.id);load();}}>Delete</button>
        </td></tr>))}</tbody></table></div>
  </div>);
}
