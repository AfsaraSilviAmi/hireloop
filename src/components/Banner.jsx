"use client";

import { Button, Input, SearchField } from "@heroui/react";
import Image from "next/image";
import { Search, MapPin, Briefcase, Building2, Users } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative overflow-hidden min-h-screen">
      
      {/* Background Glow */}
      

     

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-10 text-center">
        
        {/* Top Badge */}
        <div className="inline-flex text-md items-center gap-2 border border-white/10 bg-white/5 px-4 py-2 rounded-full text-gray-300 backdrop-blur-md">
          <span className="text-lg">💼</span>
          <span className="font-bold">50,000+</span>
          <span> NEW JOBS THIS MONTH</span>
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-4xl md:text-6xl font-bold leading-tight">
          Find Your Dream Job Today
        </h1>

        {/* Description */}
        <p className="mt-5 text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          HireLoop connects top talent with world-class companies.
          Browse thousands of curated opportunities and land your next role —
          faster.
        </p>

        {/* Search Box */}
 
       <div className="mt-12 max-w-4xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-3xl p-2 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center w-full">
          
          {/* Job Search Field */}
          <div className="w-full flex-1">
            <SearchField 
              aria-label="Search jobs"
              name="search"
              className="w-full bg-transparent"
            >
              <SearchField.Group className="bg-transparent border-none shadow-none w-full flex items-center px-4 h-14 gap-3">
                <Search size={20} className="text-gray-400 flex-shrink-0" />
                <SearchField.Input 
                  placeholder="Job title, skill or company" 
                  className="text-white placeholder:text-gray-500 text-base bg-transparent border-none outline-none focus:ring-0 w-full"
                />
              </SearchField.Group>
            </SearchField>
          </div>

          {/* Vertical Divider Line for Desktop */}
          <div className="hidden md:block h-6 w-[1px] bg-white/10 mx-2 flex-shrink-0" />

          {/* Location Search Field */}
          <div className="w-full flex-1">
            <SearchField 
              aria-label="Search location"
              name="location"
              className="w-full bg-transparent"
            >
              <SearchField.Group className="bg-transparent border-none shadow-none w-full flex items-center px-4 h-14 gap-3">
                <MapPin size={20} className="text-gray-400 flex-shrink-0" />
                <SearchField.Input 
                  placeholder="Location or Remote" 
                  className="text-white placeholder:text-gray-500 text-base bg-transparent border-none outline-none focus:ring-0 w-full"
                />
              </SearchField.Group>
            </SearchField>
          </div>

          {/* Search Action Button */}
          <div className="w-full md:w-auto shrink-0 p-1">
            <Button
              isIconOnly
              className="h-12 w-12 bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-lg shadow-blue-500/20 rounded-xl w-full md:w-12"
            >
              <Search size={22} strokeWidth={2.5} />
            </Button>
          </div>

        </div>
        {/* Trending Positions Section */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-md">
          <span className="text-gray-500 font-normal">Trending Position</span>
          {[
            "Product Designer",
            "AI Engineering",
            "Dev-ops Engineer",
          ].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full font-normal bg-white/5 border border-white/10 text-gray-300 hover:border-white/30 transition-colors cursor-pointer text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Globe Section */}
      
<div className="relative mt-4 flex flex-col items-center justify-end overflow-hidden pb-16 min-h-137.5 md:min-h-210">
          
          {/* Globe Backdrop Image layer */}
          <div className="absolute inset-x-0 top-0 bottom-0 z-0 flex justify-center pointer-events-none select-none opacity-60">
          <Image src="/globe.png" alt="Globe" width={1400} height={1200} priority className=" w-full object-cover scale-125 md:scale-115 select-none pointer-events-none" />
          </div>

          {/* Text Content - Positioned perfectly over the globe curve center */}
          <div className="relative z-20 text-center px-4 mb-10 md:mb-14 mt-6 md:mt-14">
            <h2 className="text-2xl md:text-4xl font-normal leading-snug tracking-tight">
              Assisting over 15,000 job seekers
              <br />
              find their dream positions.
            </h2>
          </div>

          {/* Stats Cards - Resting on top at the absolute bottom layer edge */}
          <div className="relative z-20 w-full grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 md:mt-16">
            {[
              [<Briefcase key="1" size={20} className="text-gray-400" />, "50K", "Active Jobs"],
              [<Building2 key="2" size={20} className="text-gray-400" />, "12K", "Companies"],
              [<Search key="3" size={20} className="text-gray-400" />, "2M", "Job Seekers"],
              [<Users key="4" size={20} className="text-gray-400" />, "97%", "Satisfaction Rate"],
            ].map(([icon, number, label]) => (
              <div
                key={label}
                className="bg-[#0d0d0d]/90 border border-white/10 rounded-3xl p-8 backdrop-blur-xl text-left flex flex-col justify-between min-h-[180px] shadow-2xl"
              >
                <div className="mb-4">{icon}</div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold tracking-tight">{number}</div>
                  <div className="text-gray-400 mt-2 text-xs md:text-sm font-medium opacity-80">{label}</div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;