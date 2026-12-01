import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
};

const SOLUTIONS = [
  {
    team: "Revenue Operations",
    headline: "Eliminate Spreadsheet Forecasting Forever",
    desc: "Unify CRM opportunity stages, product usage telemetry, and billing expansion into one verifiable ARR forecast.",
    metric: "+28% Forecast Accuracy",
  },
  {
    team: "Engineering & Data",
    headline: "Zero-Maintenance Event Pipelines",
    desc: "Typed webhook schemas, automatic retries, dead-letter queues, and Snowflake reverse-ETL built in.",
    metric: "42ms Median Latency",
  },
  {
    team: "Customer Success",
    headline: "Proactive Churn Prevention",
    desc: "Spot declining workspace engagement 60 days before renewal and trigger automated executive playbooks.",
    metric: "128% Net Dollar Retention",
  },
  {
    team: "Enterprise Security",
    headline: "Compliance Without Velocity Trade-Offs",
    desc: "SOC 2 Type II, HIPAA-ready encryption, RBAC, and granular EU/US data residency controls.",
    metric: "99.99% Global Uptime",
  },
];

export default function SolutionsPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
          By Department
        </span>
        <h1 className="mt-2 font-tech text-4xl font-bold text-white sm:text-5xl">
          Built for Every High-Velocity Team
        </h1>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SOLUTIONS.map((s) => (
            <div
              key={s.team}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121216] p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#6366F1]">
                    {s.team}
                  </span>
                  <span className="rounded-full bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                    {s.metric}
                  </span>
                </div>
                <h2 className="mt-4 font-tech text-2xl font-bold text-white">
                  {s.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {s.desc}
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
              >
                See {s.team} Playbook <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
