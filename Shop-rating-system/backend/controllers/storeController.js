const pool = require('../config/db');

exports.addStore = async (req, res) => {
  try {
    const { name, email, address } = req.body;
    const owner_id = req.user.id; // 🔐 use ID from JWT, not body

    if (!name || !email || !address || !owner_id) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const result = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, address, owner_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Add Store Error:', err.message);
    res.status(500).json({ message: err.message });
  }
};



exports.getAllStores = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, COALESCE(AVG(r.rating), 0)::NUMERIC(2,1) AS average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
      ORDER BY s.name ASC;
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStore = async (req, res) => {
  try {
    const storeId = req.params.id;
    await pool.query('DELETE FROM stores WHERE id = $1', [storeId]);
    res.json({ message: 'Store deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

