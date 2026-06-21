jest.mock('../../core/server', () => ({
  serverMutation: jest.fn(),
}));

const { submitApplication } = require('../applications');
const { serverMutation } = require('../../core/server');

describe('applications actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls serverMutation with /api/applications and the submission data', async () => {
    const submissionData = {
      jobId: 'job-1',
      userId: 'user-1',
      resume: 'resume-url',
      coverLetter: 'I am interested...',
    };
    serverMutation.mockResolvedValue({ insertedId: 'app-1' });

    const result = await submitApplication(submissionData);

    expect(serverMutation).toHaveBeenCalledWith('/api/applications', submissionData);
    expect(result).toEqual({ insertedId: 'app-1' });
  });

  it('passes through empty submission data', async () => {
    serverMutation.mockResolvedValue({});

    await submitApplication({});

    expect(serverMutation).toHaveBeenCalledWith('/api/applications', {});
  });

  it('propagates errors from serverMutation', async () => {
    serverMutation.mockRejectedValue(new Error('Server error'));

    await expect(submitApplication({ jobId: 'job-1' })).rejects.toThrow('Server error');
  });
});
