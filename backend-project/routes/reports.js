const router = require('express').Router();
const db = require('../config/db');

function range(period) {
  if (period === 'daily') return 'DATE(p.paidAt)=CURDATE()';
  if (period === 'weekly') return 'YEARWEEK(p.paidAt,1)=YEARWEEK(CURDATE(),1)';
  if (period === 'monthly') return 'YEAR(p.paidAt)=YEAR(CURDATE()) AND MONTH(p.paidAt)=MONTH(CURDATE())';
  return '1=1';
}

router.get('/bookings/:period', async (req, res) => {
  const w = range(req.params.period);
  const [rows] = await db.query(`
    SELECT bk.id, ps.fullName, r.origin, r.destination, s.departureTime, bk.seatNumber, bk.status, bk.bookingDate
    FROM bookings bk
    JOIN passengers ps ON bk.passengerId=ps.id
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    JOIN payments p ON p.bookingId=bk.id
    WHERE ${w}
    ORDER BY bk.bookingDate DESC`);
  res.json(rows);
});

router.get('/payments/:period', async (req, res) => {
  const w = range(req.params.period);
  const [rows] = await db.query(`
    SELECT p.id, ps.fullName, r.origin, r.destination, p.amount, p.method, p.paymentStatus, p.paidAt
    FROM payments p
    JOIN bookings bk ON p.bookingId=bk.id
    JOIN passengers ps ON bk.passengerId=ps.id
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    WHERE ${w}
    ORDER BY p.paidAt DESC`);
  res.json(rows);
});

router.get('/payments', async (req, res) => {
  const { from, to } = req.query;
  const [rows] = await db.query(`
    SELECT p.id, ps.fullName, r.origin, r.destination, p.amount, p.method, p.paymentStatus, p.paidAt
    FROM payments p
    JOIN bookings bk ON p.bookingId=bk.id
    JOIN passengers ps ON bk.passengerId=ps.id
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    WHERE DATE(p.paidAt) BETWEEN ? AND ?
    ORDER BY p.paidAt DESC`, [from, to]);
  res.json(rows);
});

module.exports = router;
