const request = require('supertest');
const app = require('../src/app');

describe('Smoke Test', () => {
    it('should return 200 OK on /health', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.body.status).toEqual('ok');
    });

    it('should return 200 OK on Home page /', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.text).toContain('Me-Shopping'); // Basic check for content
    });

    it('should return 200 OK on Shop page /shop', async () => {
        const res = await request(app).get('/shop');
        expect(res.statusCode).toEqual(200);
    });

    it('should return 200 OK on Login page /auth/login', async () => {
        const res = await request(app).get('/auth/login');
        expect(res.statusCode).toEqual(200);
    });

    it('should return 200 OK on Register page /auth/register', async () => {
        const res = await request(app).get('/auth/register');
        expect(res.statusCode).toEqual(200);
    });

    it('should return 200 OK on Cart page /cart', async () => {
        const res = await request(app).get('/cart');
        expect(res.statusCode).toEqual(200);
    });

    it('should handle 404 for unknown routes', async () => {
        // By default express returns 404 HTML, but we check if it doesn't crash
        const res = await request(app).get('/unknown-route-xyz');
        expect(res.statusCode).not.toEqual(500);
        expect(res.statusCode).toEqual(404);
    });
});
