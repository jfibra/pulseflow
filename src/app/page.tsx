import Link from "next/link";
import { Activity, ArrowRight, Zap, ShieldCheck, Cpu, BarChart3, Workflow, Globe } from "lucide-react";
import { LiveDashboardPreview } from "@/components/LiveDashboardPreview";

const BENTO = [
  { icon: Workflow, title: "Visual Workflow Engine", desc: "Trigger cross-tool automations across CRM, billing, and Slack with sub-50ms latency." },
  { icon: Cpu, title: "Predictive Deal Scoring", desc: "Machine-learning models surface renewal and expansion signals weeks ahead." },
  { icon: BarChart3, title: "Board-Ready Telemetry", desc: "Live ARR waterfalls, cohort retention curves, and automated executive snapshots." },
  { icon: ShieldCheck, title: "SOC 2 Type II & SSO", desc: "SAML SSO, SCIM provisioning, field-level encryption, and immutable audit logs." },
  { icon: Zap, title: "Zero-ETL Connectors", desc: "Bi-directional sync with Salesforce, HubSpot, Stripe, Snowflake, and Linear." },
  { icon: Globe, title: "Multi-Region Edge", desc: "EU & US data residency with 99.99% uptime SLA for global revenue teams." },
];

export default function HomePage() {
  return (
    <>
      {/* Exact The7 CodeWorks (fse-software-agency) Centered Royal-Blue Constellation Hero */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#060A24] via-[#0E1954] to-[#1D329E] px-4 py-24 text-center">
        {/* Subtle Geometric Constellation Mesh SVG (bottom corners) */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 w-full opacity-25"
          viewBox="0 0 1440 320"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 160L120 230L260 190L380 290L180 320M120 230L40 300M260 190L420 240L520 320" stroke="#62F2FF" strokeWidth="1" />
          <path d="M1440 140L1300 220L1140 180L1020 290L1260 320M1300 220L1390 300M1140 180L980 250" stroke="#62F2FF" strokeWidth="1" />
          <circle cx="120" cy="230" r="3" fill="#62F2FF" />
          <circle cx="260" cy="190" r="3" fill="#62F2FF" />
          <circle cx="380" cy="290" r="3" fill="#62F2FF" />
          <circle cx="1300" cy="220" r="3" fill="#62F2FF" />
          <circle cx="1140" cy="180" r="3" fill="#62F2FF" />
          <circle cx="1020" cy="290" r="3" fill="#62F2FF" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Glowing Centered Logo Mark */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#62F2FF] via-[#3B82F6] to-[#2563EB] text-[#060A24] shadow-2xl shadow-cyan-400/25">
            <Activity className="h-12 w-12 stroke-[2.5]" />
          </div>

          <h1 className="mt-8 font-tech text-6xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-white">Pulse</span>
            <span className="bg-gradient-to-r from-[#62F2FF] to-[#3B82F6] bg-clip-text text-transparent">
              Flow
            </span>
          </h1>

          <p className="mt-5 text-lg font-medium text-slate-200 sm:text-2xl">
            We build scalable autonomous revenue systems
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold tracking-wider text-[#62F2FF] sm:text-sm">
            <span>React</span>
            <span>•</span>
            <span>Next.js</span>
            <span>•</span>
            <span>AI Agents</span>
            <span>•</span>
            <span>Snowflake</span>
            <span>•</span>
            <span>AWS</span>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#62F2FF] px-7 py-3.5 text-sm font-bold text-[#060A24] transition hover:bg-white"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#62F2FF]"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Product Dashboard Section */}
      <section className="bg-[#060A24] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#62F2FF]">
              Live Product Telemetry
            </span>
            <h2 className="mt-2 font-tech text-3xl font-bold text-white sm:text-4xl">
              Explore the Autonomous Workspace
            </h2>
          </div>
          <LiveDashboardPreview />
        </div>
      </section>

      {/* Capabilities Bento */}
      <section className="border-t border-white/10 bg-[#080E30] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-tech text-3xl font-bold text-white sm:text-4xl">
            What We Do
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BENTO.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0D1645]/80 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#62F2FF]/15 text-[#62F2FF]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-tech text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
