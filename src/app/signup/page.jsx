"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { User, Mail, Lock, Upload } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function SignupPage() {
  const onSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const user = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
     image: formData.get("image"),
  };

 

  const { data, error } = await authClient.signUp.email({
    name: user.name,
    email: user.email,
    password: user.password,
    image: user.image || undefined,
  });

  if (error) {
    alert(error);
  } else {
    alert("Account created successfully!");
  }
};

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute left-1/2 top-20 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#302B84]/30 blur-[120px]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <Image src="/logo.png" alt="HireLoop" width={180} height={60} priority />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Create Your Account</h1>
              <p className="mt-2 text-sm text-gray-400">
                Start exploring thousands of opportunities.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={onSubmit}>
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Full Name
                </label>

                <div className="flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4">
                  <User size={18} className="text-gray-500" />

                  <input
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Email
                </label>

                <div className="flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4">
                  <Mail size={18} className="text-gray-500" />

                  <input
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Password
                </label>

                <div className="flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4">
                  <Lock size={18} className="text-gray-500" />

                  <input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div>
  <label className="mb-2 block text-sm text-gray-400">
    Profile Image URL (Optional)
  </label>

  <div className="flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4">
    <Upload size={18} className="text-gray-500" />

    <input
      name="image"
      type="text"
      placeholder="https://example.com/image.jpg"
      className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
    />
  </div>
</div>

              {/* Submit */}
              <Button
                type="submit"
                className="h-12 w-full bg-[#564DED] text-white font-semibold rounded-xl"
              >
                Create Account
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link href="/login" className="text-[#7B74FF] hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}