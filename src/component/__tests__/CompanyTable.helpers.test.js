describe('CompanyTable helper functions', () => {
  // Extracted from CompanyTable.jsx for unit testing
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const getStatusDetails = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return { color: 'text-emerald-500', label: 'Approved' };
      case 'rejected':
        return { color: 'text-rose-500', label: 'Rejected' };
      case 'pending':
      default:
        return { color: 'text-amber-500', label: 'Pending' };
    }
  };

  const getInitials = (name) => {
    return name
      ? name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
      : 'CO';
  };

  describe('formatDate', () => {
    it('returns empty string for falsy input', () => {
      expect(formatDate(null)).toBe('');
      expect(formatDate(undefined)).toBe('');
      expect(formatDate('')).toBe('');
    });

    it('formats a valid ISO date string', () => {
      const result = formatDate('2023-10-12T00:00:00Z');
      expect(result).toMatch(/Oct/);
      expect(result).toMatch(/12/);
      expect(result).toMatch(/2023/);
    });

    it('formats a date with month, day, and year', () => {
      const result = formatDate('2024-01-05');
      expect(result).toMatch(/Jan/);
      expect(result).toMatch(/05/);
      expect(result).toMatch(/2024/);
    });
  });

  describe('getStatusDetails', () => {
    it('returns approved styling for "approved" status', () => {
      const result = getStatusDetails('approved');
      expect(result).toEqual({ color: 'text-emerald-500', label: 'Approved' });
    });

    it('returns approved styling for "Approved" (case-insensitive)', () => {
      const result = getStatusDetails('Approved');
      expect(result).toEqual({ color: 'text-emerald-500', label: 'Approved' });
    });

    it('returns rejected styling for "rejected" status', () => {
      const result = getStatusDetails('rejected');
      expect(result).toEqual({ color: 'text-rose-500', label: 'Rejected' });
    });

    it('returns pending styling for "pending" status', () => {
      const result = getStatusDetails('pending');
      expect(result).toEqual({ color: 'text-amber-500', label: 'Pending' });
    });

    it('defaults to pending for unknown status', () => {
      const result = getStatusDetails('unknown');
      expect(result).toEqual({ color: 'text-amber-500', label: 'Pending' });
    });

    it('defaults to pending for null/undefined', () => {
      expect(getStatusDetails(null)).toEqual({ color: 'text-amber-500', label: 'Pending' });
      expect(getStatusDetails(undefined)).toEqual({ color: 'text-amber-500', label: 'Pending' });
    });
  });

  describe('getInitials', () => {
    it('extracts initials from a two-word name', () => {
      expect(getInitials('Acme Corp')).toBe('AC');
    });

    it('extracts initials from a single-word name', () => {
      expect(getInitials('Google')).toBe('G');
    });

    it('limits initials to 2 characters for long names', () => {
      expect(getInitials('Very Long Company Name')).toBe('VL');
    });

    it('returns uppercase initials', () => {
      expect(getInitials('tech startup')).toBe('TS');
    });

    it('returns "CO" as default for falsy name', () => {
      expect(getInitials('')).toBe('CO');
      expect(getInitials(null)).toBe('CO');
      expect(getInitials(undefined)).toBe('CO');
    });
  });
});
