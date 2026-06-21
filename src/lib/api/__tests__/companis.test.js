jest.mock('../../core/server', () => ({
  serverQuery: jest.fn(),
}));

jest.mock('../../core/session', () => ({
  getUserSession: jest.fn(),
}));

const { getCompanies, getCompany, getCompanyLoginUserInfo } = require('../companis');
const { serverQuery } = require('../../core/server');
const { getUserSession } = require('../../core/session');

describe('companies API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCompanies', () => {
    it('calls serverQuery with /api/companies', async () => {
      const mockCompanies = [{ name: 'Acme' }, { name: 'Globex' }];
      serverQuery.mockResolvedValue(mockCompanies);

      const result = await getCompanies();

      expect(serverQuery).toHaveBeenCalledWith('/api/companies');
      expect(result).toEqual(mockCompanies);
    });
  });

  describe('getCompany', () => {
    it('calls serverQuery with the recruiter ID query param', async () => {
      const mockCompany = { name: 'Acme', recruiterId: 'rec-1' };
      serverQuery.mockResolvedValue(mockCompany);

      const result = await getCompany('rec-1');

      expect(serverQuery).toHaveBeenCalledWith('/api/my/companies?recruiterId=rec-1');
      expect(result).toEqual(mockCompany);
    });
  });

  describe('getCompanyLoginUserInfo', () => {
    it('fetches the company for the logged-in user', async () => {
      const mockUser = { id: 'user-42' };
      getUserSession.mockResolvedValue(mockUser);
      serverQuery.mockResolvedValue({ name: 'UserCo' });

      const result = await getCompanyLoginUserInfo();

      expect(getUserSession).toHaveBeenCalled();
      expect(serverQuery).toHaveBeenCalledWith('/api/my/companies?recruiterId=user-42');
      expect(result).toEqual({ name: 'UserCo' });
    });

    it('passes undefined recruiterId when no user session', async () => {
      getUserSession.mockResolvedValue(null);
      serverQuery.mockResolvedValue(null);

      await getCompanyLoginUserInfo();

      expect(serverQuery).toHaveBeenCalledWith('/api/my/companies?recruiterId=undefined');
    });
  });
});
