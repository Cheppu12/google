const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { ensureAuthenticated } = require('../middlewares/authMiddleware');

router.get('/orders', ensureAuthenticated, orderController.getMyOrders);

module.exports = router;
