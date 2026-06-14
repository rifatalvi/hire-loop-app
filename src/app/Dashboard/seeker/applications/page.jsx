import { getApplicationsByJobId } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';
import React from 'react';
import ApplicationsTable from './ApplicationTable';

const ApplicationPage = async () => {
    const user = await getUserSession();
    const applications = await getApplicationsByJobId(user.id); 
    return (
        <div>
            <ApplicationsTable applications={applications} />
        </div>
    );
};

export default ApplicationPage;