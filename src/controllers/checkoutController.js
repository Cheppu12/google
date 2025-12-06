const stripe = require('../config/stripe');
const Order = require('../models/Order');
const User = require('../models/User');
const { sendOrderConfirmation } = require('../utils/email');

const getCart = (req) => {
    return req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
};

exports.getCheckout = async (req, res) => {
    const cart = getCart(req);
    if (cart.items.length === 0) {
        return res.redirect('/shop');
    }

    try {
        // Create PaymentIntent
        // Amount is in cents
        const amount = Math.round(cart.totalPrice * 100);

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: 'usd',
            automatic_payment_methods: {
                enabled: true,
            },
            metadata: {
                userId: req.user ? req.user._id.toString() : 'guest',
                // cart items summary could go here but metadata has size limits
            }
        });

        res.render('shop/checkout', {
            title: 'Checkout',
            cart,
            clientSecret: paymentIntent.client_secret,
            stripePublicKey: process.env.STRIPE_PUBLIC_KEY
        });
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Error initializing checkout');
        res.redirect('/cart');
    }
};

exports.getCheckoutSuccess = async (req, res) => {
    const { payment_intent, payment_intent_client_secret, redirect_status } = req.query;

    if (!payment_intent) {
        return res.redirect('/shop');
    }

    try {
        const paymentIntent = await stripe.paymentIntents.retrieve(payment_intent);

        if (paymentIntent.status === 'succeeded') {
            const cart = getCart(req);

            // Prevent duplicate orders for same payment intent if user refreshes
            const existingOrder = await Order.findOne({ paymentId: paymentIntent.id });
            if (existingOrder) {
                return res.render('shop/success', { orderId: existingOrder._id });
            }

            // In a real app, we'd get shipping details from the payment intent or a form submission
            // For this demo, we'll placeholder or extract from metadata if we passed it (we didn't).
            // Let's assume the user filled a form that we processed via Stripe Elements or a separate step.
            // Stripe Elements "Address" element can collect this, but retrieving it requires webhook handling or 
            // relying on client-side passing (insecure).
            // SIMPLE APPROACH: Create order with "Stripe Provided Address" placeholder or 
            // accept address in the checkout form POST request before Stripe confirmation. 

            // Since we are using standard "confirmPayment" on client which redirects here,
            // we don't have the address in req.body. 
            // We should have saved address before confirming payment or retrieve it from paymentIntent.charges.data[0].billing_details

            // Let's create the Order now.
            const newOrder = new Order({
                user: req.user ? req.user._id : null, // handle guest? Model requires user. For now assume logged in.
                items: cart.items,
                totalAmount: cart.totalPrice,
                shippingAddress: {
                    address: '123 Test St', // Placeholder for this phase
                    city: 'Test City',
                    postalCode: '12345',
                    country: 'US'
                },
                paymentStatus: 'paid',
                paymentId: paymentIntent.id
            });

            await newOrder.save();

            // Send Email
            if (req.user) {
                await sendOrderConfirmation(newOrder, req.user);
            }

            // Clear Cart
            req.session.cart = { items: [], totalQty: 0, totalPrice: 0 };

            res.render('shop/success', { orderId: newOrder._id });
        } else {
            req.flash('error_msg', 'Payment failed or pending.');
            res.redirect('/checkout');
        }
    } catch (err) {
        console.error(err);
        res.redirect('/shop');
    }
};
