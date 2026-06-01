const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (_, res) => {
  const [rows] = await db.query('SELECT * FROM routes ORDER BY id DESC');
  res.json(rows);
});
router.post('/', async (req, res) => {
  const { origin, destination, distanceKm, price } = req.body;
  const [r] = await db.query('INSERT INTO routes (origin,destination,distanceKm,price) VALUES (?,?,?,?)', [origin, destination, distanceKm || 0, price]);
  res.json({ id: r.insertId });
});
router.put('/:id', async (req, res) => {
  const { origin, destination, distanceKm, price } = req.body;
  await db.query('UPDATE routes SET origin=?,destination=?,distanceKm=?,price=? WHERE id=?', [origin, destination, distanceKm, price, req.params.id]);
  res.json({ message: 'Updated' });
});
router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM routes WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
