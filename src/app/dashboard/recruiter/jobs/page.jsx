
import JobsTable from '@/components/dashboard/JobsTable';
import { getRecruiterCompany } from '@/lib/api/companies';
import { getCompanyJobs } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import React from 'react';

const RecruiterJobs = async() => {
    const user = await getUserSession();
       const company = await getRecruiterCompany(user?.id);
    const jobs = await getCompanyJobs(company._id)
    return (
        <div>
            <h1>Recuiter/Company Jobs</h1>
            <div>
                <JobsTable jobs={jobs}></JobsTable>
            </div>
        </div>
    );
};

export default RecruiterJobs;