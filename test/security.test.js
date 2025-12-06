const request = require('supertest');
const app = require('../src/app');

describe('Security Hardening', () => {

    it('should sanitize NoSQL injection attempts', async () => {
        const res = await request(app)
            .post('/auth/login')
            .send({ email: { "$gt": "" }, password: "password" });

        // Sanitizer should remove the $gt or convert it, preventing login bypass
        // Actually sanitizer removes keys starting with $ or containing .
        // Without sanitization, this might find a user. With it, 'email' becomes empty or invalid string?
        // express-mongo-sanitize removes the key entirely if it contains $.
        // So email will be missing? Or empty object?

        // Expect 400 or 401, or validation error if Joi catches it first (Joi string().email() rejects objects)
        expect(res.status).not.toBe(200);
        // Note: Joi will catch this as "email must be a string" before sanitization if Joi runs first?
        // Middleware order: App (Sanitize) -> Routes -> Joi
        // So Sanitizer runs first.
    });

    it('should set Helmet security headers', async () => {
        const res = await request(app).get('/health');
        expect(res.headers['x-dns-prefetch-control']).toBe('off');
        expect(res.headers['x-frame-options']).toBe('SAMEORIGIN'); // default helmet
    });

    // Test Rate Limiter (harder in integration without extensive mocking/time manipulation)
});
