"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Mail, Lock } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

export default function LoginPage() {
    const route = useRouter()
    const searchParams = useSearchParams()
    const redirectTo = searchParams.get("redirect") || ""
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const user = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const { data, error } = await authClient.signIn.email({
      email: user.email,
      password: user.password,
    });

    if (error) {
      toast.error(error);
    } else {
      toast.success("Login successful!");
      console.log(data);
      route.push(redirectTo || "/")
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-20 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#302B84]/30 blur-[120px]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/logo.png"
              alt="HireLoop"
              width={180}
              height={60}
              priority
            />
          </div>

          {/* Card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Welcome Back</h1>
              <p className="mt-2 text-sm text-gray-400">
                Login to continue exploring opportunities.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={onSubmit}>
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

              {/* Submit */}
              <Button
                type="submit"
                className="h-12 w-full bg-[#564DED] text-white font-semibold rounded-xl"
              >
                Login
              </Button>
            </form>

            {/* Footer */}
            <p className="mt-6 text-center text-sm text-gray-400">
              Don’t have an account?{" "}
              <Link href={`signup?redirect=${redirectTo}`} className="text-[#7B74FF] hover:underline">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}