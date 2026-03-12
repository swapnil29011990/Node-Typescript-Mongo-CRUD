import request from 'supertest';
import { app } from '../app';

describe('App basic routes', () => {
  it('GET / should return health message', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Employee CRUD API is running');
  });
});

