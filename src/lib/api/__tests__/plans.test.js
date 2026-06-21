jest.mock('../../core/server', () => ({
  serverQuery: jest.fn(),
}));

const { getPlansById } = require('../plans');
const { serverQuery } = require('../../core/server');

describe('plans API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls serverQuery with the plan ID query param', async () => {
    const mockPlan = { id: 'plan-1', name: 'Pro' };
    serverQuery.mockResolvedValue(mockPlan);

    const result = await getPlansById('plan-1');

    expect(serverQuery).toHaveBeenCalledWith('/api/plans?plan_id=plan-1');
    expect(result).toEqual(mockPlan);
  });

  it('propagates errors from serverQuery', async () => {
    serverQuery.mockRejectedValue(new Error('Plan not found'));

    await expect(getPlansById('invalid')).rejects.toThrow('Plan not found');
  });
});
