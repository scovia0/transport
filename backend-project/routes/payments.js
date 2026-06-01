const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (_, res) => {
  const [rows] = await db.query(`
    SELECT p.*, bk.passengerId, ps.fullName, r.origin, r.destination
    FROM payments p
    JOIN bookings bk ON p.bookingId=bk.id
    JOIN passengers ps ON bk.passengerId=ps.id
    JOIN schedules s ON bk.scheduleId=s.id
    JOIN routes r ON s.routeId=r.id
    ORDER BY p.paidAt DESC`);
  res.json(rows);
});

module.exports = router;
