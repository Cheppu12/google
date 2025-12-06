const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail', // Or use host/port for other providers
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.sendOrderConfirmation = async (order, user) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.warn('Email credentials not set, skipping confirmation email.');
            return;
        }

        const mailOptions = {
            from: `"Me-Shopping" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: 'Order Confirmation - Me-Shopping',
            html: `
                <h1>Thank you for your order, ${user.name}!</h1>
                <p>Order ID: ${order._id}</p>
                <p>Total Amount: $${order.totalAmount}</p>
                <h2>Items:</h2>
                <ul>
                    ${order.items.map(item => `<li>${item.title} x ${item.qty} - $${item.price}</li>`).join('')}
                </ul>
                <p>We will ship your items to:</p>
                <p>${order.shippingAddress.address}, ${order.shippingAddress.city}</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log(`Order confirmation sent to ${user.email}`);
    } catch (err) {
        console.error('Error sending email:', err);
    }
};
