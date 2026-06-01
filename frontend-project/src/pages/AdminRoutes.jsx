import { useEffect, useState } from 'react';
import api from '../api/axios';
export default function AdminRoutes() {
  const [list,setList]=useState([]); const [f,setF]=useState({origin:'',destination:'',distanceKm:'',price:''}); const [edit,setEdit]=useState(null);
  const load=async()=>setList((await api.get('/routes')).data);
  useEffect(()=>{load();},[]);
  const save=async(e)=>{e.preventDefault();
    if(edit) await api.put('/routes/'+edit,f); else await api.post('/routes',f);
    setF({origin:'',destination:'',distanceKm:'',price:''}); setEdit(null); load();
  };
  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">Routes</h1>
    <form onSubmit={save} className="card p-4 mt-6 grid md:grid-cols-5 gap-3">
      <input className="input" placeholder="Origin" value={f.origin} onChange={e=>setF({...f,origin:e.target.value})} required/>
      <input className="input" placeholder="Destination" value={f.destination} onChange={e=>setF({...f,destination:e.target.value})} required/>
      <input type="number" step="0.1" className="input" placeholder="Distance km" value={f.distanceKm} onChange={e=>setF({...f,distanceKm:e.target.value})}/>
      <input type="number" className="input" placeholder="Price RWF" value={f.price} onChange={e=>setF({...f,price:e.target.value})} required/>
      <button className="btn btn-gold">{edit?'Update':'Add'}</button>
    </form>
    <div className="card mt-6 overflow-x-auto"><table className="w-full text-sm">
      <thead><tr><th className="table-th">Origin</th><th className="table-th">Destination</th><th className="table-th">Km</th><th className="table-th">Price</th><th className="table-th">Actions</th></tr></thead>
      <tbody>{list.map(r=>(<tr key={r.id}>
        <td className="table-td">{r.origin}</td><td className="table-td">{r.destination}</td><td className="table-td">{r.distanceKm}</td><td className="table-td">RWF {Number(r.price).toLocaleString()}</td>
        <td className="table-td space-x-2">
          <button className="text-gold" onClick={()=>{setEdit(r.id);setF({origin:r.origin,destination:r.destination,distanceKm:r.distanceKm,price:r.price});}}>Edit</button>
          <button className="text-red-400" onClick={async()=>{await api.delete('/routes/'+r.id);load();}}>Delete</button>
        </td></tr>))}</tbody></table></div>
  </div>);
}
