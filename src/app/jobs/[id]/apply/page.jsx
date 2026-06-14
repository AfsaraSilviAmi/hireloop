import { getJobById } from "@/lib/api/jobs";
import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import React from "react";
import JobApply from "./JobApply";
import { getApplicationsByApplicant } from "@/lib/api/applications";
import Link from "next/link";
import { getPlanById } from "@/lib/api/plans";

const ApplyPage = async ({ params }) => {
  const { id } = await params;

  const user = await getUserSession();

  if (!user) {
    redirect(`/login?redirect=/jobs/${id}/apply`);
  }

  if (user.role !== "seeker") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-[#121214] border border-zinc-800 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">⚠️</div>

          <h2 className="text-2xl font-semibold text-white mb-2">
            Access Restricted
          </h2>

          <p className="text-zinc-400">
            Only <span className="text-white font-medium">Job Seekers</span>{" "}
            can apply for job positions.
          </p>
        </div>
      </div>
    );
  }

  const applications = await getApplicationsByApplicant(user.id);

  const plan = await getPlanById(user?.plan || 'seeker_free')
 

  const job = await getJobById(id);

  const remaining =
    plan.maxApplicationPerMonth - applications.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Apply for Position
        </h1>

        <p className="text-zinc-400 mt-2">
          Complete your application and submit it to the employer.
        </p>
      </div>

      {/* Plan Card */}
      <div className="bg-[#121214] border border-zinc-800 rounded-2xl p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-zinc-400 text-sm">Current Plan</p>

            <h3 className="text-xl font-semibold text-white">
              {plan.name}
            </h3>

            <p className="text-zinc-400 mt-1">
              Applications Used:{" "}
              <span className="text-white font-medium">
                {applications.length}
              </span>{" "}
              / {plan.maxApplicationPerMonth}
            </p>
          </div>

          <Link
            href="/plans"
            className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-white text-black font-medium hover:opacity-90 transition"
          >
            Upgrade Plan
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-white"
              style={{
                width: `${
                  (applications.length /
                    plan.maxApplicationPerMonth) *
                  100
                }%`,
              }}
            />
          </div>

          <p className="text-zinc-500 text-sm mt-2">
            {remaining > 0
              ? `${remaining} application${
                  remaining > 1 ? "s" : ""
                } remaining this month`
              : "You have reached your monthly application limit"}
          </p>
        </div>
      </div>

      {/* Application Form or Limit Message */}
      {applications.length < plan.maxApplicationPerMonth ? (
        <JobApply applicant={user} job={job} />
      ) : (
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center">
          <h3 className="text-xl font-semibold text-red-400 mb-2">
            Application Limit Reached
          </h3>

          <p className="text-zinc-300 mb-4">
            You have used all{" "}
            {plan.maxApplicationPerMonth} applications available
            in your current plan.
          </p>

          <Link
            href="/plans"
            className="inline-flex items-center px-5 py-2 rounded-lg bg-white text-black font-medium hover:opacity-90 transition"
          >
            View Plans
          </Link>
        </div>
      )}
    </div>
  );
};

export default ApplyPage;