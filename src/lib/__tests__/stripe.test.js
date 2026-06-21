jest.mock('server-only', () => ({}));
jest.mock('stripe', () => {
  return jest.fn().mockImplementation(() => ({
    checkout: { sessions: { create: jest.fn() } },
  }));
});

const { PRICING_LIST_DATA } = require('../stripe');

describe('stripe module', () => {
  it('exports PRICING_LIST_DATA as an object', () => {
    expect(PRICING_LIST_DATA).toBeDefined();
    expect(typeof PRICING_LIST_DATA).toBe('object');
  });

  it('contains all expected plan keys', () => {
    const expectedKeys = [
      'seeker_free',
      'seeker_pro',
      'seeker_premium',
      'recruiter_free',
      'recruiter_pro',
      'recruiter_enterprise',
    ];

    expectedKeys.forEach((key) => {
      expect(PRICING_LIST_DATA).toHaveProperty(key);
    });
  });

  it('has exactly 6 pricing entries', () => {
    expect(Object.keys(PRICING_LIST_DATA)).toHaveLength(6);
  });

  it('all values are non-empty strings starting with price_', () => {
    Object.values(PRICING_LIST_DATA).forEach((priceId) => {
      expect(typeof priceId).toBe('string');
      expect(priceId.length).toBeGreaterThan(0);
      expect(priceId).toMatch(/^price_/);
    });
  });

  it('maps seeker_free to the correct price ID', () => {
    expect(PRICING_LIST_DATA.seeker_free).toBe('price_1TgP1X2KoehXIF2gFx92EaAF');
  });

  it('maps recruiter_enterprise to the correct price ID', () => {
    expect(PRICING_LIST_DATA.recruiter_enterprise).toBe('price_1TgPFM2KoehXIF2gVfUfYXlv');
  });
});
