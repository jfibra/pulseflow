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
    <div>
      <section className="bg-gradient-to-b from-[#060A24] to-[#13226B] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
            By Department
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold sm:text-5xl">
            Built for Every High-Velocity Team
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 text-[#0B1120]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {SOLUTIONS.map((s) => (
              <div
                key={s.team}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-[#F8FAFC] p-8 transition hover:border-[#3150FF] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#3150FF]">
                      {s.team}
                    </span>
                    <span className="rounded-xs bg-[#3150FF]/10 px-3 py-1 text-xs font-bold text-[#3150FF]">
                      {s.metric}
                    </span>
                  </div>
                  <h2 className="mt-4 font-tech text-2xl font-bold text-[#0B1120]">
                    {s.headline}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3150FF] hover:underline"
                >
                  See {s.team} Playbook <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
