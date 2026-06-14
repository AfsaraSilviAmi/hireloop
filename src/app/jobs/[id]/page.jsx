import React from 'react';
import { getJobById } from '../../../lib/api/jobs';
import Image from 'next/image';
import { Button, Chip } from '@heroui/react';
import Link from 'next/link';

const DetailsPage = async({params}) => {
    const {id} = await params
    const job = await getJobById(id)
    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 py-10">
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

    {/* LEFT SIDE */}
    <div className="lg:col-span-2">
      <div className="bg-[#121214] border border-zinc-800 rounded-2xl p-8">

        {/* Header */}
        <div className="flex gap-4 items-center">
          <div className="w-20 h-20 rounded-xl overflow-hidden border border-zinc-700">
            <Image
              src={job.companyLogo}
              alt={job.companyName}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white">
              {job.jobTitle}
            </h1>

            <p className="text-zinc-400">
              {job.companyName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <Chip>{job.jobType}</Chip>
          <Chip>{job.jobCategory}</Chip>

          {job.isRemote ? (
            <Chip color="success">
              Remote
            </Chip>
          ) : (
            <Chip>
              {job.location}
            </Chip>
          )}
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-white mb-4">
            Responsibilities
          </h2>

          <p className="text-zinc-400 leading-7">
            {job.responsibilities}
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-white mb-4">
            Requirements
          </h2>

          <p className="text-zinc-400 leading-7">
            {job.requirements}
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-white mb-4">
            Benefits
          </h2>

          <p className="text-zinc-400 leading-7">
            {job.benefits}
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT SIDEBAR */}
    <div>
      <div className="sticky top-24 bg-[#121214] border border-zinc-800 rounded-2xl p-6">

       

        <div className="mt-8 space-y-5">

          <div>
            <p className="text-zinc-500 text-sm">
              Salary
            </p>

            <p className="text-white font-medium">
              {job.currency} {job.minSalary} - {job.maxSalary}
            </p>
          </div>

          <div>
            <p className="text-zinc-500 text-sm">
              Job Type
            </p>

            <p className="text-white font-medium capitalize">
              {job.jobType}
            </p>
          </div>

          <div>
            <p className="text-zinc-500 text-sm">
              Category
            </p>

            <p className="text-white font-medium capitalize">
              {job.jobCategory}
            </p>
          </div>

          <div>
            <p className="text-zinc-500 text-sm">
              Location
            </p>

            <p className="text-white font-medium">
              {job.isRemote ? "Remote" : job.location}
            </p>
          </div>

          <div>
            <p className="text-zinc-500 text-sm">
              Application Deadline
            </p>

            <p className="text-white font-medium">
              {job.deadline}
            </p>
          </div>

        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6">
          <div className="flex items-center gap-3">
            
          
             <Link href={`/jobs/${id}/apply`} className="w-full bg-gray-700 text-center p-2 rounded-full">
                Apply for this job
             </Link>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>
        </div>
    );
};

export default DetailsPage;