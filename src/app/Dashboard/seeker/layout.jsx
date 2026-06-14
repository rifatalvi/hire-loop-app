import { RequireRole } from '@/lib/core/session';
import React from 'react';

const layoutPage = async ({ children }) => {
    await RequireRole("seeker");
    return children;
};

export default layoutPage;