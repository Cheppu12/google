const Product = require('../models/Product');

// Helper to get cart from session
const getCart = (req) => {
    return req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
};

exports.getHome = async (req, res) => {
    try {
        const products = await Product.find().limit(4).lean();
        res.render('home', { title: 'Me-Shopping', products, isHome: true });
    } catch (err) {
        console.error(err);
        res.render('error/500');
    }
};

exports.getShop = async (req, res) => {
    try {
        const { category, page = 1 } = req.query;
        const limit = 12;
        const query = category ? { category } : {};

        const products = await Product.find(query)
            .limit(limit)
            .skip((page - 1) * limit)
            .lean();

        const count = await Product.countDocuments(query);

        res.render('shop/index', {
            title: 'Shop',
            products,
            currentCategory: category,
            currentPage: parseInt(page),
            totalPages: Math.ceil(count / limit)
        });
    } catch (err) {
        console.error(err);
        res.render('error/500');
    }
};

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).lean();
        if (!product) return res.render('error/404');
        res.render('shop/product', { title: product.title, product });
    } catch (err) {
        console.error(err);
        res.render('error/404');
    }
};

exports.getCart = (req, res) => {
    res.render('shop/cart', { title: 'Shopping Cart', cart: getCart(req) });
};

exports.addToCart = async (req, res) => {
    try {
        const productId = req.params.id;
        const cart = getCart(req);

        const product = await Product.findById(productId);
        if (!product) return res.redirect('/shop');

        const existingItemIndex = cart.items.findIndex(p => p.productId == productId);

        if (existingItemIndex >= 0) {
            cart.items[existingItemIndex].qty++;
        } else {
            cart.items.push({
                productId: product._id,
                title: product.title,
                price: product.price,
                image: product.imageUrl,
                qty: 1
            });
        }

        cart.totalQty++;
        cart.totalPrice += product.price;

        req.session.cart = cart;
        res.redirect('/cart'); // Or back to product page
    } catch (err) {
        console.error(err);
        res.redirect('/shop');
    }
};

exports.updateCart = (req, res) => {
    const { productId, action } = req.body;
    const cart = getCart(req);
    const itemIndex = cart.items.findIndex(p => p.productId == productId);

    if (itemIndex >= 0) {
        const item = cart.items[itemIndex];
        if (action === 'remove') {
            cart.totalQty -= item.qty;
            cart.totalPrice -= item.price * item.qty;
            cart.items.splice(itemIndex, 1);
        } else if (action === 'increase') {
            item.qty++;
            cart.totalQty++;
            cart.totalPrice += item.price;
        } else if (action === 'decrease') {
            item.qty--;
            cart.totalQty--;
            cart.totalPrice -= item.price;
            if (item.qty <= 0) {
                cart.items.splice(itemIndex, 1);
            }
        }
    }

    // Float precision fix simple
    cart.totalPrice = Math.round(cart.totalPrice * 100) / 100;

    req.session.cart = cart;
    res.redirect('/cart');
};
