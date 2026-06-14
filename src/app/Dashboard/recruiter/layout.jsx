import { RequireRole } from '@/lib/core/session';
import React from 'react';

const layoutPage = async ({ children }) => {
    await RequireRole("recruiter");
    return children;
};

export default layoutPage;