import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About PulseFlow AI",
};

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
          About Us
        </span>
        <h1 className="mt-2 font-tech text-4xl font-bold text-white sm:text-5xl">
          Built by Distributed Systems &amp; RevOps Engineers
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400">
          PulseFlow AI was founded to replace fragile glue scripts and stale
          spreadsheets with a single low-latency operational intelligence layer
          for modern software companies.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { v: "48M+", l: "Monthly Automations" },
            { v: "99.99%", l: "Measured Global SLA" },
            { v: "620+", l: "B2B Teams Powered" },
          ].map((m) => (
            <div key={m.l} className="rounded-2xl border border-white/10 bg-[#121216] p-6">
              <div className="font-tech text-3xl font-bold text-[#22D3EE]">{m.v}</div>
              <div className="mt-1 text-xs text-zinc-400">{m.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
