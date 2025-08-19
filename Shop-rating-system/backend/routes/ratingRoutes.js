const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const authenticate = require('../middlewares/authMiddleware');

router.post('/', authenticate, ratingController.submitRating);
router.get('/:id', authenticate, ratingController.getStoreRatings);

module.exports = router;