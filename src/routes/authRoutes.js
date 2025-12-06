const express = require('express');
const router = express.Router();
const passport = require('passport');
const authController = require('../controllers/authController');
const { validate, registerSchema, loginSchema } = require('../utils/validation');

// Login Page
router.get('/login', authController.getLogin);

// Register Page
router.get('/register', authController.getRegister);

// Register Handle
router.post('/register', validate(registerSchema), authController.register);

// Login Handle
router.post('/login', validate(loginSchema), authController.login);

// Logout Handle
router.get('/logout', authController.logout);

// Google Auth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google Callback
router.get(
    '/google/callback',
    passport.authenticate('google', { failureRedirect: '/auth/login' }),
    (req, res) => {
        res.redirect('/');
    }
);

module.exports = router;
