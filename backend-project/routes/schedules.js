const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  const { origin, destination, date } = req.query;
  let sql = `SELECT s.*, b.plateNumber, b.model, r.origin, r.destination, r.price
             FROM schedules s
             JOIN buses b ON s.busId=b.id
             JOIN routes r ON s.routeId=r.id WHERE 1=1`;
  const params = [];
  if (origin) { sql += ' AND r.origin LIKE ?'; params.push(`%${origin}%`); }
  if (destination) { sql += ' AND r.destination LIKE ?'; params.push(`%${destination}%`); }
  if (date) { sql += ' AND DATE(s.departureTime)=?'; params.push(date); }
  sql += ' ORDER BY s.departureTime ASC';
  const [rows] = await db.query(sql, params);
  res.json(rows);
});
router.post('/', async (req, res) => {
  const { busId, routeId, departureTime, arrivalTime, availableSeats } = req.body;
  const [r] = await db.query('INSERT INTO schedules (busId,routeId,departureTime,arrivalTime,availableSeats) VALUES (?,?,?,?,?)', [busId, routeId, departureTime, arrivalTime, availableSeats]);
  res.json({ id: r.insertId });
});
router.put('/:id', async (req, res) => {
  const { busId, routeId, departureTime, arrivalTime, availableSeats } = req.body;
  await db.query('UPDATE schedules SET busId=?,routeId=?,departureTime=?,arrivalTime=?,availableSeats=? WHERE id=?', [busId, routeId, departureTime, arrivalTime, availableSeats, req.params.id]);
  res.json({ message: 'Updated' });
});
router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM schedules WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
