import { getApplicationsByJobId } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';
import ApplicationsTable from './ApplicationTable';

const ApplicationPage = async () => {
    const user = await getUserSession();
    if (!user) {
        redirect('/auth/signin?redirect=/Dashboard/seeker/applications');
    }
    const applications = await getApplicationsByJobId(user.id); 
    return (
        <div>
            <ApplicationsTable applications={applications} />
        </div>
    );
};

export default ApplicationPage;