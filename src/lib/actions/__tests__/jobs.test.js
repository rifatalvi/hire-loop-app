jest.mock('../../core/server', () => ({
  serverQuery: jest.fn(),
}));

const { serverQuery } = require('../../core/server');

const MOCK_BASE_URI = 'http://localhost:3000';

describe('jobs actions', () => {
  const originalEnv = process.env;
  let createJobs, getJobs;

  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    process.env = { ...originalEnv, NEXT_SERVER_BSE_URI: MOCK_BASE_URI };
    global.fetch = jest.fn();

    jest.mock('../../core/server', () => ({
      serverQuery: jest.fn(),
    }));

    const mod = require('../jobs');
    createJobs = mod.createJobs;
    getJobs = mod.getJobs;
  });

  afterEach(() => {
    process.env = originalEnv;
    delete global.fetch;
  });

  describe('createJobs', () => {
    it('sends a POST request with JSON body to /api/jobs', async () => {
      const jobData = {
        jobTitle: 'Software Engineer',
        companyName: 'Acme',
        minSalary: '100000',
        maxSalary: '150000',
      };
      const mockResponse = { insertedId: 'job-1' };
      global.fetch.mockResolvedValue({
        ok: true,
        json: jest.fn().mockResolvedValue(mockResponse),
      });

      const result = await createJobs(jobData);

      expect(global.fetch).toHaveBeenCalledWith(`${MOCK_BASE_URI}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      });
      expect(result).toEqual(mockResponse);
    });

    it('returns null when the server responds with a non-ok status', async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 500,
      });

      const result = await createJobs({ jobTitle: 'Test' });

      expect(result).toBeNull();
    });

    it('returns null when fetch throws a network error', async () => {
      global.fetch.mockRejectedValue(new Error('Network failure'));

      const result = await createJobs({ jobTitle: 'Test' });

      expect(result).toBeNull();
    });

    it('returns null when JSON parsing fails', async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        json: jest.fn().mockRejectedValue(new SyntaxError('Invalid JSON')),
      });

      const result = await createJobs({ jobTitle: 'Test' });

      expect(result).toBeNull();
    });
  });

  describe('getJobs', () => {
    it('delegates to serverQuery with /api/jobs', async () => {
      const { serverQuery: sq } = require('../../core/server');
      const mockJobs = [{ id: 'job-1', title: 'Dev' }];
      sq.mockResolvedValue(mockJobs);

      const result = await getJobs();

      expect(sq).toHaveBeenCalledWith('/api/jobs');
      expect(result).toEqual(mockJobs);
    });
  });
});
