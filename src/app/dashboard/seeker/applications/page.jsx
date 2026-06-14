import ApplicationTable from '@/components/dashboard/ApplicationTable';
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';
import React from 'react';

const ApplicationsPage = async() => {
    const user = await getUserSession()
    const jobs = await getApplicationsByApplicant(user.id)
    return (
        <div>
           <ApplicationTable jobs={jobs}></ApplicationTable>
        </div>
    );
};

export default ApplicationsPage;