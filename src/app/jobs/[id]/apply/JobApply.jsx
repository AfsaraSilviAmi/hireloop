"use client";

import React, { useState } from "react";
import {
  Form,
  Button,
  TextField,
  Label,
  Input,
  Description,
  FieldError,
} from "@heroui/react";
import { submitApplication } from "@/lib/actions/applications";
import { toast } from "react-toastify";

const JobApply = ({ job, applicant }) => {
  const [resume, setResume] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();

    const formData = {
      resume,
      portfolio,
      message,
    };

    const submissionData = {
          jobId: job._id,
      jobTitle:job.jobTitle,
      companyName: job.companyName,
      applicantId: applicant?.id,
      applicantName: applicant?.name,
      applicantEmail: applicant?.email,
      status: "applied",
      ...formData
    }

    console.log("APPLICATION DATA:", submissionData);

    const res = await submitApplication(submissionData)
     if(res.insertedId){
      toast.success("Application has been submitted successfully")
      setResume("");
    setPortfolio("");
    setMessage("");
     }
    // send to backend later
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#121214] border border-zinc-800 rounded-2xl p-6 my-5">

      <h1 className="text-2xl font-semibold text-white mb-6">
        Apply for {job.jobTitle}
      </h1>

      <Form onSubmit={handleSubmit} className="space-y-5">

        {/* Resume Link */}
        <TextField isRequired>
          <Label className="text-zinc-300">Resume URL</Label>

          <Input
            type="url"
            placeholder="https://your-resume-link.com"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-white"
          />

          <Description className="text-zinc-500">
            Paste your Google Drive / resume link
          </Description>

          <FieldError />
        </TextField>

        {/* Portfolio Link (NEW FIELD) */}
        <TextField>
          <Label className="text-zinc-300">Portfolio URL (Optional)</Label>

          <Input
            type="url"
            placeholder="https://your-portfolio.com"
            value={portfolio}
            onChange={(e) => setPortfolio(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-white"
          />

          <Description className="text-zinc-500">
            GitHub, personal website, or portfolio link
          </Description>

          <FieldError />
        </TextField>

        {/* Optional Message */}
        <TextField>
          <Label className="text-zinc-300">Cover Letter (Optional)</Label>

          <Input
            placeholder="Why are you a good fit?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-white"
          />

          <Description className="text-zinc-500">
            You can briefly explain your experience or motivation
          </Description>

          <FieldError />
        </TextField>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <Button type="submit" color="primary" className="w-full">
            Apply Now
          </Button>

          <Button
            type="reset"
            variant="outline"
            className="w-full"
            onPress={() => {
              setResume("");
              setPortfolio("");
              setMessage("");
            }}
          >
            Reset
          </Button>
        </div>

      </Form>
    </div>
  );
};

export default JobApply;