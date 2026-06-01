const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Passenger register
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    if (!fullName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const hash = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO passengers (fullName,email,phone,password) VALUES (?,?,?,?)', [fullName, email, phone, hash]);
    res.json({ message: 'Registered successfully' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Passenger login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query('SELECT * FROM passengers WHERE email=?', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });
    const u = rows[0];
    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: u.id, role: 'passenger', name: u.fullName }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: u.id, fullName: u.fullName, email: u.email, role: 'passenger' } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Admin login
router.post('/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await db.query('SELECT * FROM admins WHERE username=?', [username]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });
    const u = rows[0];
    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: u.id, role: 'admin', name: u.username }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: u.id, username: u.username, role: 'admin' } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
