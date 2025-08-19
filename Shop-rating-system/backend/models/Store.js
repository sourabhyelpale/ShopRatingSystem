const pool = require('../config/db');

const createStoreTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS stores (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100),
      address VARCHAR(400),
      owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL
    );
  `);
};

module.exports = { createStoreTable };