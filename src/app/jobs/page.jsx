
import JobListingContainer from "@/components/jobs/JobListingContainer";
import { getJobs } from "@/lib/api/jobs";



const JobsPage = async () => {
  const jobs = await getJobs();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <JobListingContainer initialJobs={jobs} />
    </div>
  );
};

export default JobsPage;