const Order = require('../models/Order');
const { sendOrderConfirmation } = require('../utils/email'); // Reuse for status updates if expanded

// Customer: Get My Orders
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
        res.render('shop/orders', {
            title: 'My Orders',
            orders
        });
    } catch (err) {
        console.error(err);
        res.render('error/500');
    }
};

// Admin: Get All Orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .lean();

        res.render('admin/orders', {
            title: 'Manage Orders',
            orders,
            layout: 'admin/layout'
        });
    } catch (err) {
        console.error(err);
        res.render('error/500');
    }
};

// Admin: Update Status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        await Order.findByIdAndUpdate(orderId, { status });

        // Optional: Send email notification here

        req.flash('success_msg', 'Order status updated');
        res.redirect('/admin/orders');
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Error updating status');
        res.redirect('/admin/orders');
    }
};
