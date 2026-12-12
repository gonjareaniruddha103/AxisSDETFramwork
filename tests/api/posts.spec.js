const { test, expect } = require('@playwright/test');
const API_BASE = process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder API', () => {
  test('GET all posts validates status, content type and mandatory fields', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
    for (const field of ['userId', 'id', 'title', 'body']) expect(posts[0]).toHaveProperty(field);
  });

  test('GET post by id validates response fields', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/1`);
    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post).toHaveProperty('userId');
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('body');
  });

  test('POST creates simulated post and returns generated id', async ({ request }) => {
    const payload = { userId: 1, title: 'ASL Playwright automation', body: 'Created from API test' };
    const response = await request.post(`${API_BASE}/posts`, { data: payload });
    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');
    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);
  });

  test('PUT updates post response', async ({ request }) => {
    const payload = { id: 1, userId: 1, title: 'Updated title', body: 'Updated body' };
    const response = await request.put(`${API_BASE}/posts/1`, { data: payload });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
  });

  test('PATCH partially updates post response', async ({ request }) => {
    const response = await request.patch(`${API_BASE}/posts/1`, { data: { title: 'Patched title' } });
    expect(response.status()).toBe(200);
    expect((await response.json()).title).toBe('Patched title');
  });

  test('DELETE validates simulated delete response', async ({ request }) => {
    const response = await request.delete(`${API_BASE}/posts/1`);
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body === '' || body === '{}').toBeTruthy();
  });

  test('GET non-existing post returns 404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/99999`);
    expect(response.status()).toBe(404);
  });

  test('incomplete POST payload documents actual service behavior', async ({ request }) => {
    const response = await request.post(`${API_BASE}/posts`, { data: { title: 'Only title' } });
    // JSONPlaceholder may accept incomplete payloads; validate observed contract rather than assume 400.
    expect([201, 400]).toContain(response.status());
  });
});
