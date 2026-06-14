import { RequireRole } from '@/lib/core/session';
import React from 'react';

const layoutAdminPage = async ({ children }) => {
    await RequireRole("admin");
    return children;
};

export default layoutAdminPage;