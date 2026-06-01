const router = require('express').Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

router.get('/', async (_, res) => {
  const [rows] = await db.query(`
    SELECT bk.*, p.fullName as passengerName, p.email, r.origin, r.destination, r.price,
           s.departureTime, b.plateNumber, t.ticketCode
    FROM bookings bk
    JOIN passengers p ON bk.passengerId=p.id
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    JOIN buses b ON s.busId=b.id
    LEFT JOIN tickets t ON t.bookingId=bk.id
    ORDER BY bk.bookingDate DESC`);
  res.json(rows);
});

router.get('/mine', auth, async (req, res) => {
  const [rows] = await db.query(`
    SELECT bk.*, r.origin, r.destination, r.price, s.departureTime, b.plateNumber, t.ticketCode
    FROM bookings bk
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    JOIN buses b ON s.busId=b.id
    LEFT JOIN tickets t ON t.bookingId=bk.id
    WHERE bk.passengerId=?
    ORDER BY bk.bookingDate DESC`, [req.user.id]);
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const { scheduleId, seatNumber, paymentMethod } = req.body;
    const [sched] = await conn.query('SELECT s.*, r.price FROM schedules s JOIN routes r ON s.routeId=r.id WHERE s.id=? FOR UPDATE', [scheduleId]);
    if (!sched.length) throw new Error('Schedule not found');
    if (sched[0].availableSeats <= 0) throw new Error('No seats available');

    const [bk] = await conn.query('INSERT INTO bookings (passengerId,scheduleId,seatNumber,status) VALUES (?,?,?,"confirmed")',
      [req.user.id, scheduleId, seatNumber]);
    const bookingId = bk.insertId;

    const ticketCode = 'TKT-' + Date.now() + '-' + bookingId;
    await conn.query('INSERT INTO tickets (bookingId,ticketCode) VALUES (?,?)', [bookingId, ticketCode]);
    await conn.query('INSERT INTO payments (bookingId,amount,method,paymentStatus) VALUES (?,?,?,"paid")',
      [bookingId, sched[0].price, paymentMethod || 'mtn_momo']);
    await conn.query('UPDATE schedules SET availableSeats=availableSeats-1 WHERE id=?', [scheduleId]);

    await conn.commit();
    res.json({ bookingId, ticketCode, amount: sched[0].price });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ message: e.message });
  } finally { conn.release(); }
});

router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM bookings WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
