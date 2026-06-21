const MOCK_BASE_URI = 'http://localhost:3000';

describe('server core utilities', () => {
  const originalEnv = process.env;
  let serverQuery, serverMutation;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv, NEXT_SERVER_BSE_URI: MOCK_BASE_URI };
    global.fetch = jest.fn();

    const mod = require('../server');
    serverQuery = mod.serverQuery;
    serverMutation = mod.serverMutation;
  });

  afterEach(() => {
    process.env = originalEnv;
    delete global.fetch;
  });

  describe('serverQuery', () => {
    it('fetches data from the correct URL and returns JSON', async () => {
      const mockData = { id: 1, name: 'Test' };
      global.fetch.mockResolvedValue({
        json: jest.fn().mockResolvedValue(mockData),
      });

      const result = await serverQuery('/api/test');

      expect(global.fetch).toHaveBeenCalledWith(`${MOCK_BASE_URI}/api/test`);
      expect(result).toEqual(mockData);
    });

    it('constructs the full URL by combining base URI and path', async () => {
      global.fetch.mockResolvedValue({
        json: jest.fn().mockResolvedValue([]),
      });

      await serverQuery('/api/jobs?status=active');

      expect(global.fetch).toHaveBeenCalledWith(
        `${MOCK_BASE_URI}/api/jobs?status=active`
      );
    });

    it('propagates fetch errors', async () => {
      global.fetch.mockRejectedValue(new Error('Network error'));

      await expect(serverQuery('/api/test')).rejects.toThrow('Network error');
    });

    it('propagates JSON parsing errors', async () => {
      global.fetch.mockResolvedValue({
        json: jest.fn().mockRejectedValue(new SyntaxError('Unexpected token')),
      });

      await expect(serverQuery('/api/test')).rejects.toThrow('Unexpected token');
    });
  });

  describe('serverMutation', () => {
    it('sends a POST request by default with JSON body', async () => {
      const mockResponse = { success: true };
      const payload = { name: 'Test Company' };
      global.fetch.mockResolvedValue({
        json: jest.fn().mockResolvedValue(mockResponse),
      });

      const result = await serverMutation('/api/company', payload);

      expect(global.fetch).toHaveBeenCalledWith(`${MOCK_BASE_URI}/api/company`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      expect(result).toEqual(mockResponse);
    });

    it('supports custom HTTP methods like PATCH', async () => {
      const payload = { status: 'Approved' };
      global.fetch.mockResolvedValue({
        json: jest.fn().mockResolvedValue({ modifiedCount: 1 }),
      });

      await serverMutation('/api/company/123', payload, 'PATCH');

      expect(global.fetch).toHaveBeenCalledWith(
        `${MOCK_BASE_URI}/api/company/123`,
        expect.objectContaining({ method: 'PATCH' })
      );
    });

    it('serializes the body as JSON', async () => {
      const payload = { nested: { key: 'value' }, arr: [1, 2] };
      global.fetch.mockResolvedValue({
        json: jest.fn().mockResolvedValue({}),
      });

      await serverMutation('/api/test', payload);

      const callArgs = global.fetch.mock.calls[0][1];
      expect(callArgs.body).toBe(JSON.stringify(payload));
    });

    it('propagates fetch errors', async () => {
      global.fetch.mockRejectedValue(new Error('Server down'));

      await expect(
        serverMutation('/api/test', { data: 1 })
      ).rejects.toThrow('Server down');
    });
  });
});
