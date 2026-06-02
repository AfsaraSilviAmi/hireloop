"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Check, BarChart3, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    monthly: 0,
    yearly: 0,
    featured: false,
    features: [
      "Daily AI room brief tips",
      "Verified salary bands",
      "Company insight dashboards",
      "Skill supply, unlimited",
    ],
  },
  {
    name: "Growth",
    icon: BarChart3,
    monthly: 17,
    yearly: 13,
    featured: true,
    features: [
      "Daily AI room brief tips",
      "Verified salary bands",
      "Company insight dashboards",
      "Skill supply, unlimited",
    ],
  },
  {
    name: "Premium",
    icon: Crown,
    monthly: 99,
    yearly: 79,
    featured: false,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        {/* Label */}
        <p className="mb-3 text-center text-xs uppercase tracking-[0.3em] text-violet-400">
          Pricing
        </p>

        {/* Heading */}
        <h2 className="mx-auto max-w-xl text-center text-4xl font-semibold leading-tight md:text-5xl">
          Pay for the leverage,
          <br />
          not the listings
        </h2>

        {/* Billing Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-sm transition-all duration-300 ${
                billing === "monthly"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBilling("yearly")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm transition-all duration-300 ${
                billing === "yearly"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              Yearly

              <span className="rounded-full bg-fuchsia-500 px-2 py-0.5 text-[10px] text-white">
                -25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`group relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-2 ${
                  plan.featured
                    ? "border-white/20 bg-white/[0.08] shadow-[0_0_40px_rgba(255,255,255,0.08)]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {/* Featured Glow */}
                {plan.featured && (
                  <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-violet-500/20 to-transparent" />
                )}

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                        <Icon className="h-5 w-5 text-violet-400" />
                      </div>

                      <span className="font-medium">{plan.name}</span>
                    </div>

                    <div>
                      <span className="text-4xl font-bold">
                        $
                        {billing === "monthly"
                          ? plan.monthly
                          : plan.yearly}
                      </span>

                      <span className="ml-1 text-sm text-gray-500">
                        /month
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-8 text-sm text-gray-400">
                    Start building your insights hub.
                  </p>

                  {/* Features */}
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                          <Check className="h-3 w-3" />
                        </div>

                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <Button
                    radius="sm"
                    className={`mt-10 w-full justify-between ${
                      plan.featured
                        ? "bg-white text-black"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    Choose This Plan →
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}