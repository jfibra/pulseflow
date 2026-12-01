import type { Metadata } from "next";
import Link from "next/link";
import { LiveDashboardPreview } from "@/components/LiveDashboardPreview";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Features",
};

export default function FeaturesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            Product Architecture
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold text-white sm:text-5xl">
            Real-Time Intelligence Across Every Deal &amp; Workflow
          </h1>
          <p className="mt-4 text-base text-zinc-400">
            Explore our live interactive telemetry workspace below—switch
            between Revenue Pipeline, AI Automations, and Q4 Forecast views.
          </p>
        </div>

        <div className="mt-12">
          <LiveDashboardPreview />
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-7 py-3.5 text-sm font-semibold text-white"
          >
            Compare Plans &amp; Seat Pricing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
