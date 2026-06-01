const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (_, res) => {
  const [rows] = await db.query('SELECT * FROM drivers ORDER BY id DESC');
  res.json(rows);
});
router.post('/', async (req, res) => {
  const { fullName, licenseNumber, phone } = req.body;
  const [r] = await db.query('INSERT INTO drivers (fullName,licenseNumber,phone) VALUES (?,?,?)', [fullName, licenseNumber, phone]);
  res.json({ id: r.insertId });
});
router.put('/:id', async (req, res) => {
  const { fullName, licenseNumber, phone } = req.body;
  await db.query('UPDATE drivers SET fullName=?,licenseNumber=?,phone=? WHERE id=?', [fullName, licenseNumber, phone, req.params.id]);
  res.json({ message: 'Updated' });
});
router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM drivers WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
