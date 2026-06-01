import { useEffect, useState } from 'react';
import api from '../api/axios';
export default function AdminBuses() {
  const [list,setList]=useState([]); const [drivers,setDrivers]=useState([]);
  const [f,setF]=useState({plateNumber:'',capacity:'',model:'',driverId:''}); const [edit,setEdit]=useState(null);
  const load=async()=>{ setList((await api.get('/buses')).data); setDrivers((await api.get('/drivers')).data); };
  useEffect(()=>{load();},[]);
  const save=async(e)=>{e.preventDefault();
    if(edit) await api.put('/buses/'+edit,f); else await api.post('/buses',f);
    setF({plateNumber:'',capacity:'',model:'',driverId:''}); setEdit(null); load();
  };
  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">Buses</h1>
    <form onSubmit={save} className="card p-4 mt-6 grid md:grid-cols-5 gap-3">
      <input className="input" placeholder="Plate" value={f.plateNumber} onChange={e=>setF({...f,plateNumber:e.target.value})} required/>
      <input type="number" className="input" placeholder="Capacity" value={f.capacity} onChange={e=>setF({...f,capacity:e.target.value})} required/>
      <input className="input" placeholder="Model" value={f.model} onChange={e=>setF({...f,model:e.target.value})}/>
      <select className="input" value={f.driverId} onChange={e=>setF({...f,driverId:e.target.value})}>
        <option value="">-- Driver --</option>{drivers.map(d=><option key={d.id} value={d.id}>{d.fullName}</option>)}
      </select>
      <button className="btn btn-gold">{edit?'Update':'Add'}</button>
    </form>
    <div className="card mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr><th className="table-th">Plate</th><th className="table-th">Capacity</th><th className="table-th">Model</th><th className="table-th">Driver</th><th className="table-th">Actions</th></tr></thead>
        <tbody>{list.map(b=>(
          <tr key={b.id}>
            <td className="table-td">{b.plateNumber}</td><td className="table-td">{b.capacity}</td><td className="table-td">{b.model}</td><td className="table-td">{b.driverName||'-'}</td>
            <td className="table-td space-x-2">
              <button className="text-gold" onClick={()=>{setEdit(b.id);setF({plateNumber:b.plateNumber,capacity:b.capacity,model:b.model,driverId:b.driverId||''});}}>Edit</button>
              <button className="text-red-400" onClick={async()=>{await api.delete('/buses/'+b.id);load();}}>Delete</button>
            </td>
          </tr>))}
        </tbody>
      </table>
    </div>
  </div>);
}
