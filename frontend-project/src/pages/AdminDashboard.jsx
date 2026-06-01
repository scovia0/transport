import { Link } from 'react-router-dom';
const tiles = [
  { to:'/admin/buses', t:'Buses', d:'Manage fleet'},
  { to:'/admin/drivers', t:'Drivers', d:'Manage drivers'},
  { to:'/admin/routes', t:'Routes', d:'Manage routes & pricing'},
  { to:'/admin/schedules', t:'Schedules', d:'Manage departures'},
  { to:'/admin/bookings', t:'Bookings', d:'All bookings'},
  { to:'/admin/reports', t:'Reports', d:'Daily / Weekly / Monthly'},
];
export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="text-white/60 mt-1">Manage the Smart Bus operations</p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {tiles.map(t=>(
          <Link key={t.to} to={t.to} className="card p-6 hover:border-gold/50 transition">
            <h3 className="font-semibold text-lg">{t.t}</h3>
            <p className="text-white/60 text-sm mt-1">{t.d}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
