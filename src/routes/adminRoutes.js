const express = require('express');
const router = express.Router();
const { ensureAuthenticated, ensureAdmin } = require('../middlewares/authMiddleware');
const adminController = require('../controllers/adminController');
const { upload } = require('../config/cloudinary');
const { validate, productSchema } = require('../utils/validation');

// Protect all admin routes
router.use(ensureAuthenticated, ensureAdmin);

// Dashboard
router.get('/products', adminController.getDashboard);

// Add Product
router.get('/products/add', adminController.getAddProduct);
router.post('/products/add', upload.single('image'), validate(productSchema), adminController.postAddProduct);

// Edit Product
router.get('/products/edit/:id', adminController.getEditProduct);
router.post('/products/edit/:id', upload.single('image'), validate(productSchema), adminController.putEditProduct); // Using POST for form simplicity (method override optional)

// Delete Product
router.get('/products/delete/:id', adminController.deleteProduct);

// Orders
const orderController = require('../controllers/orderController');
router.get('/orders', orderController.getAllOrders);
router.post('/orders/update', orderController.updateOrderStatus);

module.exports = router;
