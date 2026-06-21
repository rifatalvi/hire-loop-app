jest.mock('../../core/server', () => ({
  serverQuery: jest.fn(),
}));

const { serverQuery } = require('../../core/server');

const MOCK_BASE_URI = 'http://localhost:3000';

describe('jobs API', () => {
  const originalEnv = process.env;
  let getJobsByUserId, getJobById;

  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    process.env = { ...originalEnv, NEXT_SERVER_BSE_URI: MOCK_BASE_URI };
    global.fetch = jest.fn();

    jest.mock('../../core/server', () => ({
      serverQuery: jest.fn(),
    }));

    const mod = require('../jobs');
    getJobsByUserId = mod.getJobsByUserId;
    getJobById = mod.getJobById;
  });

  afterEach(() => {
    process.env = originalEnv;
    delete global.fetch;
  });

  describe('getJobsByUserId', () => {
    it('fetches jobs with companyId and default active status', async () => {
      const mockJobs = [{ id: 'job-1', title: 'Dev' }];
      global.fetch.mockResolvedValue({
        ok: true,
        text: jest.fn().mockResolvedValue(JSON.stringify(mockJobs)),
      });

      const result = await getJobsByUserId('comp-1');

      expect(global.fetch).toHaveBeenCalledWith(
        `${MOCK_BASE_URI}/api/jobs?companyId=comp-1&status=active`,
        { cache: 'no-store' }
      );
      expect(result).toEqual(mockJobs);
    });

    it('accepts a custom status parameter', async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        text: jest.fn().mockResolvedValue('[]'),
      });

      await getJobsByUserId('comp-1', 'closed');

      expect(global.fetch).toHaveBeenCalledWith(
        `${MOCK_BASE_URI}/api/jobs?companyId=comp-1&status=closed`,
        { cache: 'no-store' }
      );
    });

    it('returns empty array when response is not ok', async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      });

      const result = await getJobsByUserId('comp-1');

      expect(result).toEqual([]);
    });

    it('returns empty array when response body is empty', async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        text: jest.fn().mockResolvedValue(''),
      });

      const result = await getJobsByUserId('comp-1');

      expect(result).toEqual([]);
    });

    it('returns empty array when fetch throws', async () => {
      global.fetch.mockRejectedValue(new Error('Network error'));

      const result = await getJobsByUserId('comp-1');

      expect(result).toEqual([]);
    });
  });

  describe('getJobById', () => {
    it('delegates to serverQuery with the job ID path', async () => {
      const { serverQuery: sq } = require('../../core/server');
      const mockJob = { id: 'job-1', title: 'Engineer' };
      sq.mockResolvedValue(mockJob);

      const result = await getJobById('job-1');

      expect(sq).toHaveBeenCalledWith('/api/jobs/job-1');
      expect(result).toEqual(mockJob);
    });
  });
});
