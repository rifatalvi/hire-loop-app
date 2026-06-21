jest.mock('../../core/server', () => ({
  serverQuery: jest.fn(),
}));

const { getApplicationsByJobId } = require('../applications');
const { serverQuery } = require('../../core/server');

describe('applications API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls serverQuery with the correct query parameter', async () => {
    const mockApps = [{ id: 'app-1', jobId: 'job-1' }];
    serverQuery.mockResolvedValue(mockApps);

    const result = await getApplicationsByJobId('app-123');

    expect(serverQuery).toHaveBeenCalledWith('/api/applications?application=app-123');
    expect(result).toEqual(mockApps);
  });

  it('handles undefined applicationId gracefully', async () => {
    serverQuery.mockResolvedValue([]);

    const result = await getApplicationsByJobId(undefined);

    expect(serverQuery).toHaveBeenCalledWith('/api/applications?application=undefined');
    expect(result).toEqual([]);
  });

  it('propagates errors from serverQuery', async () => {
    serverQuery.mockRejectedValue(new Error('Query failed'));

    await expect(getApplicationsByJobId('app-1')).rejects.toThrow('Query failed');
  });
});
