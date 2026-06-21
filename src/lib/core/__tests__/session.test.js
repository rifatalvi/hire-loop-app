jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}));

jest.mock('next/headers', () => ({
  headers: jest.fn().mockResolvedValue(new Map()),
}));

jest.mock('../../auth', () => ({
  auth: {
    api: {
      getSession: jest.fn(),
    },
  },
}));

const { getUserSession, RequireRole } = require('../session');
const { auth } = require('../../auth');
const { redirect } = require('next/navigation');

describe('session utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getUserSession', () => {
    it('returns the user object when a session exists', async () => {
      const mockUser = { id: 'user-1', name: 'Alice', role: 'seeker' };
      auth.api.getSession.mockResolvedValue({ user: mockUser });

      const result = await getUserSession();

      expect(result).toEqual(mockUser);
    });

    it('returns null when no session exists', async () => {
      auth.api.getSession.mockResolvedValue(null);

      const result = await getUserSession();

      expect(result).toBeNull();
    });

    it('returns null when session has no user property', async () => {
      auth.api.getSession.mockResolvedValue({});

      const result = await getUserSession();

      expect(result).toBeNull();
    });
  });

  describe('RequireRole', () => {
    it('redirects to signin when no user session exists', async () => {
      auth.api.getSession.mockResolvedValue(null);

      await RequireRole('admin');

      expect(redirect).toHaveBeenCalledWith('/auth/signin');
    });

    it('redirects to unauthorized when user role does not match', async () => {
      auth.api.getSession.mockResolvedValue({
        user: { id: 'user-1', role: 'seeker' },
      });

      await RequireRole('admin');

      expect(redirect).toHaveBeenCalledWith('/unauthorized');
    });

    it('does not redirect when user has the required role', async () => {
      auth.api.getSession.mockResolvedValue({
        user: { id: 'user-1', role: 'admin' },
      });

      await RequireRole('admin');

      expect(redirect).not.toHaveBeenCalled();
    });

    it('does not redirect for recruiter role match', async () => {
      auth.api.getSession.mockResolvedValue({
        user: { id: 'user-2', role: 'recruiter' },
      });

      await RequireRole('recruiter');

      expect(redirect).not.toHaveBeenCalled();
    });
  });
});
