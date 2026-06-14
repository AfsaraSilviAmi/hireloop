import Image from "next/image";
import Link from "next/link";
import {
  Card,
  Chip,
  Button,
} from "@heroui/react";
import { ArrowUpRight } from "@gravity-ui/icons";

export default function JobsCard({ job }) {
  return (
    <Card className="bg-[#121214] border border-zinc-800 p-5 hover:border-zinc-700 transition-all w-full">
      <Card.Content>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900">
              <Image
                src={job.companyLogo}
                alt={job.companyName}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">
                {job.jobTitle}
              </h3>

              <p className="text-zinc-400 text-sm">
                {job.companyName}
              </p>
            </div>
          </div>

          <Chip
            color="success"
            variant="flat"
            size="sm"
          >
            Active
          </Chip>
        </div>

        {/* Tags */}
       <div className="flex flex-wrap gap-2 mt-5">
  <Chip size="sm" variant="bordered">
    {job.jobType}
  </Chip>

  <Chip size="sm" variant="bordered">
    {job.jobCategory}
  </Chip>

  {job.isRemote ? (
    <Chip size="sm" color="success" variant="flat">
      🌍 Remote
    </Chip>
  ) : (
    <Chip size="sm" variant="bordered">
      📍 {job.location}
    </Chip>
  )}
</div>

        {/* Description */}
        <p className="text-zinc-400 text-sm mt-5 line-clamp-3">
          {job.responsibilities}
        </p>

        {/* Salary & Deadline */}
        <div className="border-t border-zinc-800 mt-5 pt-4 flex justify-between items-center">
          <div>
            <p className="text-white font-medium">
              {job.currency} {job.minSalary} - {job.maxSalary}
            </p>

            <p className="text-xs text-zinc-500">
              Apply before {job.deadline}
            </p>
          </div>

          <Link href={`/jobs/${job._id}`}>
            <Button
              size="sm"
             variant = "outline"
            >
              Apply Now
             <ArrowUpRight></ArrowUpRight>
            </Button>
          </Link>
        </div>
      </Card.Content>
    </Card>
  );
}