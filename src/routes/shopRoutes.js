const express = require('express');
const router = express.Router();
const shopController = require('../controllers/shopController');

const checkoutController = require('../controllers/checkoutController');
const { ensureAuthenticated } = require('../middlewares/authMiddleware'); // Should require login for checkout

router.get('/', shopController.getHome);
router.get('/shop', shopController.getShop);
router.get('/product/:id', shopController.getProduct);
router.get('/cart', shopController.getCart);
router.get('/cart/add/:id', shopController.addToCart);
router.post('/cart/update', shopController.updateCart);

// Checkout
router.get('/checkout', ensureAuthenticated, checkoutController.getCheckout);
router.get('/checkout/success', ensureAuthenticated, checkoutController.getCheckoutSuccess);

module.exports = router;
