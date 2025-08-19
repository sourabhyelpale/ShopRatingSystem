const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { secret, expiresIn } = require('../config/jwt');

exports.register = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  if (!name || !email || !password || !address) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES ($1, $2, $3, $4, $5)',
      [name, email, hashedPassword, address, role || 'user']
    );
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password, role } = req.body;

  // 🔐 Only allow hardcoded admin
  if (role === 'admin') {
    if (email !== 'admin@gmail.com' || password !== 'Admin@123') {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    // Manually return token and user info for admin
    const token = jwt.sign({ id: 0, role: 'admin' }, secret, { expiresIn });
    return res.json({
      token,
      user: { id: 0, name: 'System Admin', email, role: 'admin' },
    });
  }

  // Normal user/store-owner login
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    if (user.role !== role) {
      return res.status(403).json({ message: `Role mismatch. You are registered as ${user.role}.` });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

