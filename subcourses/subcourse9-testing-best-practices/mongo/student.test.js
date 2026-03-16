const request = require('supertest');
const app = require('./server'); // Adjust if using MVC

describe('Student API', () => {
  it('should return all students', async () => {
    const res = await request(app).get('/students');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  // Add more tests for CRUD endpoints
});
