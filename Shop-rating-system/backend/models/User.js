const pool = require('../config/db');

const createUserTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    address VARCHAR(400),
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'owner', 'admin'))
    );
  `);
};

module.exports = { createUserTable };