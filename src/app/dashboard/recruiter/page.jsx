'use client'
import StatsGrid from '@/components/dashboard/StatsGrid';
import { CircleCheck, File, Persons, Thunderbolt } from "@gravity-ui/icons";
import { useSession } from '@/lib/auth-client';
import React from 'react';

const RecruiterDashboardHomePage = () => {
    const {data:session, isPending} = useSession();

    const user = session?.user;

    const stats = [
    {
      icon: File,
      label: "Total Job Posts",
      value: 48,
    },
    {
      icon: Persons,
      label: "Total Applicants",
      value: "1,284",
    },
    {
      icon: Thunderbolt,
      label: "Active Jobs",
      value: 18,
    },
    {
      icon: CircleCheck,
      label: "Jobs Closed",
      value: 32,
    },
  ];
    return (
        <div className="ml-5">
            <h1 className="text-3xl py-3">Welcome back, {user?.name}</h1>
            <StatsGrid stats={stats}></StatsGrid>
        </div>
    );
};

export default RecruiterDashboardHomePage;