import { GET } from '../route';

describe('/api/movie/[id]', () => {
  it('should return 404 for invalid IMDb ID', async () => {
    const request = new Request('http://localhost/api/movie/invalid');
    const response = await GET(request, { params: { id: 'invalid' } });
    expect(response.status).toBe(404);
  });
});