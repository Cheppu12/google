const request = require('supertest');
const app = require('../src/app');

// Since cart is session based, testing end-to-end with supertest requires keeping cookies.
// We will test the logic by hitting routes.

describe('Shop Logic', () => {
    it('should load home page with status 200', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
    });

    it('should load shop page with status 200', async () => {
        const res = await request(app).get('/shop');
        expect(res.statusCode).toEqual(200);
    });

    // Detailed cart logic is best tested in a unit test of the controller helper if it was exported,
    // or implicit via route tests. Simple route check here.
    it('should load cart page with status 200', async () => {
        const res = await request(app).get('/cart');
        expect(res.statusCode).toEqual(200);
    });
});
