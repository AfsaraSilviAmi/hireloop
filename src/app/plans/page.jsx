"use client";

import { useState } from "react";

const seekerPlans = [
  {
    name: "Free",
    id: "seeker_free",
    price: "$0",
    duration: "/forever",
    features: [
      "Browse & save up to 10 jobs",
      "Apply to up to 3 jobs per month",
      "Basic profile",
      "Email alerts",
    ],
  },
  {
    name: "Pro",
     id: "seeker_pro",
    price: "$19",
    duration: "/month",
    featured: true,
    features: [
      "Apply to up to 30 jobs per month",
      "Unlimited saved jobs",
      "Application tracking",
      "Salary insights",
    ],
  },
  {
    name: "Premium",
     id: "seeker_premium",
    price: "$39",
    duration: "/month",
    features: [
      "Everything in Pro",
      "Unlimited applications",
      "Profile boost to recruiters",
      "Early access to new jobs",
      "Priority support",
    ],
  },
];

const recruiterPlans = [
  {
    name: "Free",
     id: "recruiter_free",
    price: "$0",
    duration: "/forever",
    features: [
      "Up to 3 active job posts",
      "Basic applicant management",
      "Standard listing visibility",
      "Great for a company's first year of hiring",
    ],
  },
  {
    name: "Growth",
     id: "recruiter_growth",
    price: "$49",
    duration: "/month",
    featured: true,
    features: [
      "Up to 10 active job posts",
      "Applicant tracking",
      "Basic analytics",
      "Email support",
    ],
  },
  {
    name: "Enterprise",
     id: "recruiter_enterprise",
    price: "$149",
    duration: "/month",
    features: [
      "Up to 50 active job posts",
      "Advanced analytics dashboard",
      "Featured job listings",
      "Team collaboration",
      "Custom branding",
      "Priority support",
    ],
  },
];

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. You can cancel your subscription at any time. Your plan remains active until the end of the billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Refunds are evaluated on a case-by-case basis. Please contact support if you believe a billing error occurred.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept major credit cards, debit cards, and supported online payment gateways.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan whenever needed.",
  },
];

export default function PlansPage() {
  const [activeTab, setActiveTab] = useState("seekers");
  const [openFAQ, setOpenFAQ] = useState(null);

  const plans =
    activeTab === "seekers" ? seekerPlans : recruiterPlans;

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold mb-4">
            Choose Your Plan
          </h1>

          <p className="text-zinc-400 max-w-2xl mx-auto">
            Flexible pricing for job seekers and recruiters.
            Start free and upgrade whenever you need more
            features.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-zinc-900 border border-zinc-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab("seekers")}
              className={`px-6 py-3 rounded-lg font-medium transition ${
                activeTab === "seekers"
                  ? "bg-white text-black"
                  : "text-zinc-400"
              }`}
            >
              For Job Seekers
            </button>

            <button
              onClick={() => setActiveTab("recruiters")}
              className={`px-6 py-3 rounded-lg font-medium transition ${
                activeTab === "recruiters"
                  ? "bg-white text-black"
                  : "text-zinc-400"
              }`}
            >
              For Recruiters
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 transition hover:-translate-y-2 duration-300 ${
                plan.featured
                  ? "border-white bg-[#121214]"
                  : "border-zinc-800 bg-[#121214]"
              }`}
            >
              {plan.featured && (
                <div className="mb-4">
                  <span className="bg-white text-black text-xs px-3 py-1 rounded-full font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold">
                {plan.name}
              </h3>

              <div className="mt-5 mb-6">
                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span className="text-zinc-400">
                  {plan.duration}
                </span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-zinc-300"
                  >
                    <span className="text-green-500">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
                   <form action="/api/checkout_sessions" method="POST">
                   <input type="hidden" name="plan_id" value={plan.id} />
      <section>
        <button type="submit" role="link" className={`w-full py-3 rounded-xl font-semibold transition ${
                  plan.featured
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "bg-zinc-800 hover:bg-zinc-700"
                }`}>
          Checkout
        </button>
      </section>
    </form>
             
            </div>
          ))}
        </div>

        {/* FAQ */}
        <section className="mt-24">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-zinc-800 rounded-2xl overflow-hidden bg-[#121214]"
              >
                <button
                  onClick={() =>
                    setOpenFAQ(
                      openFAQ === index ? null : index
                    )
                  }
                  className="w-full px-6 py-5 flex justify-between items-center text-left"
                >
                  <span className="font-medium">
                    {faq.question}
                  </span>

                  <span>
                    {openFAQ === index ? "−" : "+"}
                  </span>
                </button>

                {openFAQ === index && (
                  <div className="px-6 pb-5 text-zinc-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}