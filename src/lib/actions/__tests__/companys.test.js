jest.mock('../../core/server', () => ({
  serverMutation: jest.fn(),
}));

jest.mock('next/cache', () => ({
  revalidatePath: jest.fn(),
}));

const { createCompany, updateCompany } = require('../companys');
const { serverMutation } = require('../../core/server');
const { revalidatePath } = require('next/cache');

describe('companys actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createCompany', () => {
    it('calls serverMutation with /api/company and new company data', async () => {
      const newCompany = { name: 'Acme Corp', industry: 'Tech' };
      serverMutation.mockResolvedValue({ insertedId: 'comp-1' });

      const result = await createCompany(newCompany);

      expect(serverMutation).toHaveBeenCalledWith('/api/company', newCompany);
      expect(result).toEqual({ insertedId: 'comp-1' });
    });

    it('propagates errors', async () => {
      serverMutation.mockRejectedValue(new Error('Create failed'));

      await expect(createCompany({})).rejects.toThrow('Create failed');
    });
  });

  describe('updateCompany', () => {
    it('calls serverMutation with PATCH method and correct path', async () => {
      const updateData = { status: 'Approved' };
      serverMutation.mockResolvedValue({ modifiedCount: 1 });

      const result = await updateCompany('comp-1', updateData);

      expect(serverMutation).toHaveBeenCalledWith(
        '/api/company/comp-1',
        updateData,
        'PATCH'
      );
      expect(result).toEqual({ modifiedCount: 1 });
    });

    it('revalidates the admin companies path after update', async () => {
      serverMutation.mockResolvedValue({ modifiedCount: 1 });

      await updateCompany('comp-1', { status: 'Rejected' });

      expect(revalidatePath).toHaveBeenCalledWith('/Dashboard/admin/companies');
    });

    it('revalidates path even if modifiedCount is 0', async () => {
      serverMutation.mockResolvedValue({ modifiedCount: 0 });

      await updateCompany('comp-2', { status: 'Approved' });

      expect(revalidatePath).toHaveBeenCalledWith('/Dashboard/admin/companies');
    });
  });
});
