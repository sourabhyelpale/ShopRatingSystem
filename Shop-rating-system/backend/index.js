const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { createUserTable } = require('./models/User');
const { createStoreTable } = require('./models/Store');
const { createRatingTable } = require('./models/Rating');
const authRoutes = require('./routes/authRoutes');
const storeRoutes = require('./routes/storeRoutes');
const ratingRoutes = require('./routes/ratingRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);

app.listen(PORT, async () => {
  await createUserTable();
  await createStoreTable();
  await createRatingTable();
  console.log(`Server running on http://localhost:${PORT}`);
});