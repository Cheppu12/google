const request = require('supertest');
const app = require('../src/app');

describe('Order System', () => {
    it('should be able to access orders route (redirects if not auth)', async () => {
        const res = await request(app).get('/orders');
        expect(res.statusCode).toEqual(302);
    });
});
