import type { Metadata } from "next";
import Link from "next/link";
import { LiveDashboardPreview } from "@/components/LiveDashboardPreview";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Features",
};

export default function FeaturesPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-[#060A24] to-[#13226B] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
            Product Architecture
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold sm:text-5xl">
            Real-Time Intelligence Across Every Deal &amp; Workflow
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Explore our live interactive telemetry workspace below—switch
            between Revenue Pipeline, AI Automations, and Q4 Forecast views.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <LiveDashboardPreview />

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-sm bg-[#3150FF] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1D329E]"
            >
              Compare Plans &amp; Seat Pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
