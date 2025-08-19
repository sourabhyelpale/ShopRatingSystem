const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

router.post('/', authenticate, authorize(['owner', 'admin']), storeController.addStore);
router.get('/', authenticate, storeController.getAllStores);
router.delete('/:id', authenticate, authorize(['admin', 'owner']), storeController.deleteStore);


module.exports = router;