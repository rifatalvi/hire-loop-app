describe('JobCard helper functions', () => {
  // Extracted from JobCard.jsx for unit testing
  const formatSalary = (amount) => {
    if (!amount) return '0';
    const numericAmount = parseInt(amount, 10);
    return numericAmount >= 1000 ? `${numericAmount / 1000}k` : amount;
  };

  const getSalaryRange = (job) => {
    return job.minSalary && job.maxSalary
      ? `$${formatSalary(job.minSalary)}–$${formatSalary(job.maxSalary)} / year`
      : 'Salary Negociable';
  };

  const getJobId = (job) => {
    return job._id?.$oid || job._id;
  };

  describe('formatSalary', () => {
    it('returns "0" for falsy input', () => {
      expect(formatSalary(null)).toBe('0');
      expect(formatSalary(undefined)).toBe('0');
      expect(formatSalary('')).toBe('0');
      expect(formatSalary(0)).toBe('0');
    });

    it('converts 1000+ values to k format', () => {
      expect(formatSalary('160000')).toBe('160k');
      expect(formatSalary('100000')).toBe('100k');
      expect(formatSalary('1000')).toBe('1k');
    });

    it('returns the raw value for amounts less than 1000', () => {
      expect(formatSalary('500')).toBe('500');
      expect(formatSalary('999')).toBe('999');
    });

    it('handles numeric input', () => {
      expect(formatSalary(150000)).toBe('150k');
    });

    it('handles decimal k values', () => {
      expect(formatSalary('125000')).toBe('125k');
      expect(formatSalary('1500')).toBe('1.5k');
    });
  });

  describe('getSalaryRange', () => {
    it('formats salary range when both min and max are provided', () => {
      const job = { minSalary: '100000', maxSalary: '150000' };
      expect(getSalaryRange(job)).toBe('$100k–$150k / year');
    });

    it('returns "Salary Negociable" when minSalary is missing', () => {
      const job = { maxSalary: '150000' };
      expect(getSalaryRange(job)).toBe('Salary Negociable');
    });

    it('returns "Salary Negociable" when maxSalary is missing', () => {
      const job = { minSalary: '100000' };
      expect(getSalaryRange(job)).toBe('Salary Negociable');
    });

    it('returns "Salary Negociable" when both are missing', () => {
      const job = {};
      expect(getSalaryRange(job)).toBe('Salary Negociable');
    });
  });

  describe('getJobId', () => {
    it('extracts $oid from MongoDB-style object ID', () => {
      const job = { _id: { $oid: 'abc123' } };
      expect(getJobId(job)).toBe('abc123');
    });

    it('returns plain string _id directly', () => {
      const job = { _id: 'job-456' };
      expect(getJobId(job)).toBe('job-456');
    });

    it('returns undefined when _id is not present', () => {
      const job = {};
      expect(getJobId(job)).toBeUndefined();
    });
  });
});
