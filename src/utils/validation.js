const Joi = require('joi');

const registerSchema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

const productSchema = Joi.object({
    title: Joi.string().min(3).required(),
    price: Joi.number().min(0).required(),
    description: Joi.string().required(),
    category: Joi.string().required(),
    stock: Joi.number().min(0).required(),
    image: Joi.any() // Image validation handled by Multer file check or separate logic
});

const validate = (schema) => {
    return (req, res, next) => {
        // If it's a multipart form (product upload), req.body might not be fully populated before multer?
        // Admin middleware usually handles multer first.
        // For Joi, we validate req.body.

        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join('. ');
            req.flash('error_msg', errorMessage);
            return res.redirect('back'); // Or render specific view with errors
        }
        next();
    };
};

module.exports = {
    registerSchema,
    loginSchema,
    productSchema,
    validate
};
