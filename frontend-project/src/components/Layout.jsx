import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const nav = useNavigate();
  const loc = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.clear();
    nav('/login');
  };

  const isAdmin = user?.role === 'admin';
  const isAdminPath = loc.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-ink">
      <header className="border-b border-white/10 bg-charcoal/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
           
            <span className="font-bold text-lg tracking-wide">Smart<span className="text-gold">Bus</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {!isAdminPath && <>
              <Link to="/" className="hover:text-gold">Home</Link>
              <Link to="/schedules" className="hover:text-gold">Schedules</Link>
              {user?.role === 'passenger' && <Link to="/my-tickets" className="hover:text-gold">My Tickets</Link>}
            </>}
            {isAdmin && isAdminPath && <>
              <Link to="/admin" className="hover:text-gold">Dashboard</Link>
              <Link to="/admin/buses" className="hover:text-gold">Buses</Link>
              <Link to="/admin/drivers" className="hover:text-gold">Drivers</Link>
              <Link to="/admin/routes" className="hover:text-gold">Routes</Link>
              <Link to="/admin/schedules" className="hover:text-gold">Schedules</Link>
              <Link to="/admin/bookings" className="hover:text-gold">Bookings</Link>
              <Link to="/admin/reports" className="hover:text-gold">Reports</Link>
            </>}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            {user ? (
              <>
                <span className="text-white/60 hidden sm:inline">{user.fullName || user.username}</span>
                <button onClick={logout} className="btn btn-ghost">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Login</Link>
                <Link to="/register" className="btn btn-gold">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-white/10 py-6 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} Smart Bus Ticket System · Kigali, Rwanda
      </footer>
    </div>
  );
}
