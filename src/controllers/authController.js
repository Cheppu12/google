const passport = require('passport');
const User = require('../models/User');

exports.getLogin = (req, res) => {
    res.render('login', { title: 'Login' });
};

exports.getRegister = (req, res) => {
    res.render('register', { title: 'Register' });
};

exports.register = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;
    const errors = [];

    if (!name || !email || !password || !confirmPassword) {
        errors.push({ msg: 'Please enter all fields' });
    }

    if (password !== confirmPassword) {
        errors.push({ msg: 'Passwords do not match' });
    }

    if (password.length < 6) {
        errors.push({ msg: 'Password must be at least 6 characters' });
    }

    if (errors.length > 0) {
        return res.render('register', {
            errors,
            name,
            email,
            password,
            confirmPassword,
            title: 'Register'
        });
    }

    try {
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            errors.push({ msg: 'Email already exists' });
            return res.render('register', {
                errors,
                name,
                email,
                password,
                confirmPassword,
                title: 'Register'
            });
        }

        user = new User({
            name,
            email,
            password,
        });

        await user.save();
        req.flash('success_msg', 'You are now registered and can log in');
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.login = (req, res, next) => {
    passport.authenticate('local', {
        successRedirect: '/',
        failureRedirect: '/auth/login',
        failureFlash: true, // Requires connect-flash
    })(req, res, next);
};

exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.session.destroy((err) => {
            res.redirect('/auth/login');
        });
    });
};
