import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Schedules from './pages/Schedules.jsx';
import Book from './pages/Book.jsx';
import MyTickets from './pages/MyTickets.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminBuses from './pages/AdminBuses.jsx';
import AdminDrivers from './pages/AdminDrivers.jsx';
import AdminRoutes from './pages/AdminRoutes.jsx';
import AdminSchedules from './pages/AdminSchedules.jsx';
import AdminBookings from './pages/AdminBookings.jsx';
import AdminReports from './pages/AdminReports.jsx';

function Protected({ children, role }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!token) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/schedules" element={<Schedules />} />
        <Route path="/book/:scheduleId" element={<Protected><Book /></Protected>} />
        <Route path="/my-tickets" element={<Protected><MyTickets /></Protected>} />
        <Route path="/admin" element={<Protected role="admin"><AdminDashboard /></Protected>} />
        <Route path="/admin/buses" element={<Protected role="admin"><AdminBuses /></Protected>} />
        <Route path="/admin/drivers" element={<Protected role="admin"><AdminDrivers /></Protected>} />
        <Route path="/admin/routes" element={<Protected role="admin"><AdminRoutes /></Protected>} />
        <Route path="/admin/schedules" element={<Protected role="admin"><AdminSchedules /></Protected>} />
        <Route path="/admin/bookings" element={<Protected role="admin"><AdminBookings /></Protected>} />
        <Route path="/admin/reports" element={<Protected role="admin"><AdminReports /></Protected>} />
      </Route>
    </Routes>
  );
}
