const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// Dashboard - List all products
exports.getDashboard = async (req, res) => {
    try {
        const products = await Product.find().lean();
        res.render('admin/dashboard', {
            title: 'Admin Dashboard',
            products,
            layout: 'admin/layout'
        });
    } catch (err) {
        console.error(err);
        res.render('error/500');
    }
};

// Add Product Page
exports.getAddProduct = (req, res) => {
    res.render('admin/add-product', {
        title: 'Add Product',
        layout: 'admin/layout'
    });
};

// Add Product Logic
exports.postAddProduct = async (req, res) => {
    try {
        if (!req.file) {
            req.flash('error_msg', 'Please upload an image');
            return res.redirect('/admin/products/add');
        }

        const { title, description, price, category, stock } = req.body;

        const newProduct = new Product({
            title,
            description,
            price,
            category,
            stock,
            imageUrl: req.file.path,
            cloudinaryId: req.file.filename,
        });

        await newProduct.save();
        req.flash('success_msg', 'Product added successfully');
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products/add');
    }
};

// Edit Product Page
exports.getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).lean();
        if (!product) {
            return res.render('error/404');
        }
        res.render('admin/edit-product', {
            title: 'Edit Product',
            product,
            layout: 'admin/layout'
        });
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};

// Edit Product Logic
exports.putEditProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.redirect('/admin/products');
        }

        const { title, description, price, category, stock } = req.body;

        // Update text fields
        product.title = title;
        product.description = description;
        product.price = price;
        product.category = category;
        product.stock = stock;

        // Check if new image uploaded
        if (req.file) {
            // Destroy old image
            await cloudinary.uploader.destroy(product.cloudinaryId);
            // Set new image
            product.imageUrl = req.file.path;
            product.cloudinaryId = req.file.filename;
        }

        await product.save();
        req.flash('success_msg', 'Product updated successfully');
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            // Delete image from cloudinary
            await cloudinary.uploader.destroy(product.cloudinaryId);
            // Delete from DB
            await Product.deleteOne({ _id: req.params.id });
            req.flash('success_msg', 'Product removed');
        }
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};
