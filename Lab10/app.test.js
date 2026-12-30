const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ status: 'ok' });
});

test('POST /books without a title is rejected', async () => {
    const res = await request(app).post('/books').send({ author: 'Someone' });
    expect(res.statusCode).toBe(400);
});
