import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About PulseFlow AI",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-[#060A24] to-[#13226B] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
            About Us
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold sm:text-5xl">
            Built by Distributed Systems &amp; RevOps Engineers
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 text-[#0B1120]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-base leading-relaxed text-slate-600">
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
              <div key={m.l} className="rounded-md border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="font-tech text-3xl font-bold text-[#3150FF]">{m.v}</div>
                <div className="mt-1 text-xs font-medium text-slate-600">{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
