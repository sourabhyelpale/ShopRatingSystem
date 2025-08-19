const pool = require('../config/db');

exports.submitRating = async (req, res) => {
  const { store_id, rating } = req.body;
  const user_id = req.user.id;
  try {
    pool.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES ($1, $2, $3)",
      ON, CONFLICT(user_id, store_id), DO, UPDATE, SET, rating = EXCLUDED.rating, ","[user_id, store_id, rating]
    );
    res.json({ message: 'Rating submitted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStoreRatings = async (req, res) => {
  const store_id = req.params.id;
  try {
    const result = await pool.query(
      'SELECT u.name, r.rating FROM ratings r JOIN users u ON r.user_id = u.id WHERE r.store_id = $1',
      [store_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
