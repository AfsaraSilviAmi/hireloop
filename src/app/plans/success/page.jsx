import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createSubscriptions } from "@/lib/actions/subscriptions";

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error(
      "Please provide a valid session_id (`cs_test_...`)"
    );
  }

  const {
    status,
    customer_details: { email: customerEmail },
    metadata
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (status === "open") {
    return redirect("/");
  }

  if (status === "complete") {
     const subsInfo = {
       email: customerEmail,
       planId: metadata.planId
     }
     const result = await createSubscriptions(subsInfo)
     
    //update the user plan
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 bg-[#09090B]">
        <div className="w-full my-10 max-w-lg bg-[#121214] border border-zinc-800 rounded-3xl p-10 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✅</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold text-white mb-3">
            Payment Successful
          </h1>

          <p className="text-zinc-400 text-lg mb-8">
            Thank you for your purchase. Your subscription has
            been activated successfully.
          </p>

          {/* Email Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-8">
            <p className="text-zinc-400 text-sm mb-2">
              Confirmation Email Sent To
            </p>

            <p className="text-white font-medium break-all">
              {customerEmail}
            </p>
          </div>

          {/* Info */}
          <div className="text-zinc-400 mb-8">
            If you have any questions regarding your purchase,
            please contact our support team.
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition"
            >
              Go to Dashboard
            </Link>

            <Link
              href="/jobs"
              className="px-6 py-3 rounded-xl border border-zinc-700 text-white hover:bg-zinc-900 transition"
            >
              Browse Jobs
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-zinc-800 text-sm text-zinc-500">
            Need help? Contact{" "}
            <a
              href="mailto:support@yourdomain.com"
              className="text-white hover:underline"
            >
              support@amihireloop.com
            </a>
          </div>
        </div>
      </div>
    );
  }

  return null;
}