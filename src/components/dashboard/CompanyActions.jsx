"use client";

import { updateCompany } from "@/lib/actions/companies";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";

export default function CompanyActions({ company }) {
  

  const handleApprove = async () => {
    const result = await updateCompany(company._id, {status: "Approved"})
    if(result.modifiedCount){
     toast.success("Company has been approved")
    }
  };

  const handleReject = async () => {
   const result = await updateCompany(company._id, {status: "Rejected"})
    if(result.modifiedCount){
     toast.error("Company has been Rejected")
    }
  };
  const status = company.status?.toLowerCase();

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="light"
        className="bg-green-500/5 text-green-300 hover:bg-green-500/25"
        onPress={handleApprove}
        isDisabled={status === "approved"}
      >
        Approve
      </Button>

      <Button
        size="sm"
        variant="danger-soft"
        className="hover:bg-red-400/25"
        onPress={handleReject}
        isDisabled={status === "rejected"}
      >
        Reject
      </Button>
    </div>
  );
}