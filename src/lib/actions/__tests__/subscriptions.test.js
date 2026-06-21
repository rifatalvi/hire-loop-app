jest.mock('../../core/server', () => ({
  serverMutation: jest.fn(),
}));

const { createdSubscription } = require('../subscriptions');
const { serverMutation } = require('../../core/server');

describe('subscriptions actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls serverMutation with /api/subscriptions and subscription info', async () => {
    const subInfo = { planId: 'seeker_pro', userId: 'user-1' };
    serverMutation.mockResolvedValue({ insertedId: 'sub-1' });

    const result = await createdSubscription(subInfo);

    expect(serverMutation).toHaveBeenCalledWith('/api/subscriptions', subInfo);
    expect(result).toEqual({ insertedId: 'sub-1' });
  });

  it('propagates errors from serverMutation', async () => {
    serverMutation.mockRejectedValue(new Error('Subscription failed'));

    await expect(
      createdSubscription({ planId: 'recruiter_pro' })
    ).rejects.toThrow('Subscription failed');
  });
});
