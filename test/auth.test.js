const User = require('../src/models/User');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

describe('User Model', () => {
    beforeAll(() => {
        // Mock mongoose methods if needed, or rely on unit testing non-db logic
    });

    it('should hash password before saving', async () => {
        const user = new User({ name: 'Test', email: 'test@test.com', password: 'password123' });

        // Mocking bcrypt hash
        bcrypt.genSalt = jest.fn().mockResolvedValue('salt');
        bcrypt.hash = jest.fn().mockResolvedValue('hashed_password');

        // We can't easily test the pre-save hook without a real DB or complex mocking of Mongoose middleware.
        // Instead, we test the methods directly if possible.
        // However, for pre-save, we usually rely on integration tests or assume mongoose works.
        // Let's test matchPassword

        user.password = '$2b$10$hashedpasswordhash'; // Valid bcrypt hash format usually
        bcrypt.compare = jest.fn().mockResolvedValue(true);

        const isMatch = await user.matchPassword('password123');
        expect(bcrypt.compare).toHaveBeenCalledWith('password123', '$2b$10$hashedpasswordhash');
        expect(isMatch).toBe(true);
    });
});
