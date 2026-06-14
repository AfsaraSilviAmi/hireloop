"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { ShieldX } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="p-5 rounded-full bg-red-500/10 border border-red-500/20">
            <ShieldX className="w-14 h-14 text-red-500" />
          </div>
        </div>

        <h1 className="text-5xl font-bold text-white mb-3">
          403
        </h1>

        <h2 className="text-2xl font-semibold text-white mb-3">
          Access Denied
        </h2>

        <p className="text-gray-400 mb-8">
          You do not have permission to access this page.
          Please contact an administrator or return to a page
          you are authorized to view.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={"/"}><Button
           
            className="bg-white text-black font-medium"
          >
            Go Home
          </Button></Link>

          <Link href={"/login"}><Button
           
            variant="bordered"
          >
            Sign In
          </Button></Link>
        </div>
      </div>
    </div>
  );
}