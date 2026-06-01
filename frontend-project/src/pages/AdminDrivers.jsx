import { useEffect, useState } from 'react';
import api from '../api/axios';
export default function AdminDrivers() {
  const [list,setList]=useState([]); const [f,setF]=useState({fullName:'',licenseNumber:'',phone:''}); const [edit,setEdit]=useState(null);
  const load=async()=>setList((await api.get('/drivers')).data);
  useEffect(()=>{load();},[]);
  const save=async(e)=>{e.preventDefault();
    if(edit) await api.put('/drivers/'+edit,f); else await api.post('/drivers',f);
    setF({fullName:'',licenseNumber:'',phone:''}); setEdit(null); load();
  };
  return (<div className="max-w-7xl mx-auto px-6 py-10">
    <h1 className="text-3xl font-bold">Drivers</h1>
    <form onSubmit={save} className="card p-4 mt-6 grid md:grid-cols-4 gap-3">
      <input className="input" placeholder="Full name" value={f.fullName} onChange={e=>setF({...f,fullName:e.target.value})} required/>
      <input className="input" placeholder="License #" value={f.licenseNumber} onChange={e=>setF({...f,licenseNumber:e.target.value})} required/>
      <input className="input" placeholder="Phone" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/>
      <button className="btn btn-gold">{edit?'Update':'Add'}</button>
    </form>
    <div className="card mt-6 overflow-x-auto"><table className="w-full text-sm">
      <thead><tr><th className="table-th">Name</th><th className="table-th">License</th><th className="table-th">Phone</th><th className="table-th">Actions</th></tr></thead>
      <tbody>{list.map(d=>(<tr key={d.id}>
        <td className="table-td">{d.fullName}</td><td className="table-td">{d.licenseNumber}</td><td className="table-td">{d.phone}</td>
        <td className="table-td space-x-2">
          <button className="text-gold" onClick={()=>{setEdit(d.id);setF({fullName:d.fullName,licenseNumber:d.licenseNumber,phone:d.phone||''});}}>Edit</button>
          <button className="text-red-400" onClick={async()=>{await api.delete('/drivers/'+d.id);load();}}>Delete</button>
        </td></tr>))}</tbody></table></div>
  </div>);
}
