import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Zap,
  ShieldCheck,
  Cpu,
  BarChart3,
  Workflow,
  Globe,
  CheckCircle2,
} from "lucide-react";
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
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#060A24] via-[#0E1954] to-[#1D329E] px-4 py-24 text-center">
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 w-full opacity-25"
          viewBox="0 0 1440 320"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 160L120 230L260 190L380 290L180 320M120 230L40 300M260 190L420 240L520 320" stroke="#67EEF9" strokeWidth="1" />
          <path d="M1440 140L1300 220L1140 180L1020 290L1260 320M1300 220L1390 300M1140 180L980 250" stroke="#67EEF9" strokeWidth="1" />
          <circle cx="120" cy="230" r="3" fill="#67EEF9" />
          <circle cx="260" cy="190" r="3" fill="#67EEF9" />
          <circle cx="380" cy="290" r="3" fill="#67EEF9" />
          <circle cx="1300" cy="220" r="3" fill="#67EEF9" />
          <circle cx="1140" cy="180" r="3" fill="#67EEF9" />
          <circle cx="1020" cy="290" r="3" fill="#67EEF9" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#67EEF9] via-[#3150FF] to-[#1D329E] text-white shadow-2xl shadow-cyan-400/20">
            <Activity className="h-10 w-10 stroke-[2.5]" />
          </div>

          <h1 className="mt-7 font-tech text-5xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-white">Pulse</span>
            <span className="text-[#67EEF9]">Flow</span>
          </h1>

          <p className="mt-5 text-lg font-medium text-slate-200 sm:text-2xl">
            We build scalable autonomous revenue systems
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold tracking-wider text-[#67EEF9] sm:text-sm">
            <span>React</span>
            <span>·</span>
            <span>Next.js</span>
            <span>·</span>
            <span>AI Agents</span>
            <span>·</span>
            <span>Snowflake</span>
            <span>·</span>
            <span>AWS</span>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#67EEF9] px-7 py-3.5 text-sm font-bold text-[#060A24] transition hover:bg-white"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#67EEF9]"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* WHO WE ARE — Crisp White Split Section matching CodeWorks FSE */}
      <section className="bg-white py-20 text-[#0B1120] lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3150FF]">
              Who We Are
            </span>
            <h2 className="mt-3 font-tech text-3xl leading-tight font-bold text-[#0B1120] sm:text-4xl">
              We design and build scalable systems with a focus on{" "}
              <span className="bg-gradient-to-r from-[#3150FF] to-[#06B6D4] bg-clip-text text-transparent">
                performance and reliability
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap gap-10">
              <div className="flex items-center gap-3">
                <span className="font-tech text-4xl font-bold text-[#3150FF]">48M+</span>
                <span className="text-xs leading-snug font-medium text-slate-600">
                  monthly<br />automations
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-tech text-4xl font-bold text-[#3150FF]">620+</span>
                <span className="text-xs leading-snug font-medium text-slate-600">
                  enterprise<br />teams powered
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-slate-600">
              Our approach is simple — clear architecture, sub-50ms orchestration,
              and revenue telemetry that holds up under enterprise load.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We replace fragile glue scripts and stale spreadsheets with a single
              operational intelligence layer where stability and accuracy actually matter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="rounded-sm bg-[#3150FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D329E]"
              >
                Start a project
              </Link>
              <Link
                href="/features"
                className="rounded-sm border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0B1120] transition hover:border-[#3150FF] hover:text-[#3150FF]"
              >
                Explore platform
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PULSEFLOW + LIVE TELEMETRY — Deep Royal-Navy Contrast Band (CodeWorks FSE) */}
      <section className="bg-[#0B132B] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-tech text-3xl font-bold text-white sm:text-4xl">
                Why Pulse<span className="text-[#67EEF9]">Flow</span>
              </h2>
              <ul className="mt-7 space-y-6">
                {[
                  {
                    title: "Proven technical architecture",
                    desc: "Built for high-velocity SaaS teams requiring deterministic event pipelines and auditability.",
                  },
                  {
                    title: "Modern AI-driven orchestration",
                    desc: "Real-time deal scoring, automated forecast rolls, and zero-ETL warehouse sync out of the box.",
                  },
                  {
                    title: "Enterprise-grade reliability",
                    desc: "SOC 2 Type II certified with multi-region EU/US edge clusters and 99.99% uptime SLA.",
                  },
                ].map((pt) => (
                  <li key={pt.title} className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#67EEF9]" />
                    <div>
                      <h3 className="font-tech text-base font-bold text-white">
                        {pt.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {pt.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <LiveDashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — Clean White Capabilities Grid (CodeWorks FSE) */}
      <section className="bg-white py-20 text-[#0B1120] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3150FF]">
                Platform Capabilities
              </span>
              <h2 className="mt-2 font-tech text-3xl font-bold text-[#0B1120] sm:text-4xl">
                Engineered for Modern Revenue Teams
              </h2>
            </div>
            <Link
              href="/solutions"
              className="text-sm font-semibold text-[#3150FF] hover:underline"
            >
              View Solutions →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BENTO.map((item) => (
              <div
                key={item.title}
                className="rounded-md border border-slate-200 bg-[#F8FAFC] p-7 transition hover:border-[#3150FF] hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#3150FF]/10 text-[#3150FF]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-tech text-lg font-bold text-[#0B1120]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
