const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (_, res) => {
  const [rows] = await db.query(`SELECT b.*, d.fullName as driverName FROM buses b LEFT JOIN drivers d ON b.driverId=d.id ORDER BY b.id DESC`);
  res.json(rows);
});
router.post('/', async (req, res) => {
  const { plateNumber, capacity, model, driverId } = req.body;
  const [r] = await db.query('INSERT INTO buses (plateNumber,capacity,model,driverId) VALUES (?,?,?,?)', [plateNumber, capacity, model, driverId || null]);
  res.json({ id: r.insertId });
});
router.put('/:id', async (req, res) => {
  const { plateNumber, capacity, model, driverId } = req.body;
  await db.query('UPDATE buses SET plateNumber=?,capacity=?,model=?,driverId=? WHERE id=?', [plateNumber, capacity, model, driverId || null, req.params.id]);
  res.json({ message: 'Updated' });
});
router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM buses WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
