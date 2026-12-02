"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="bg-gradient-to-b from-[#060A24] to-[#13226B] py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
            Live Walkthrough
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold">
            Start a Project or Book a Demo
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Portfolio demo form — no external CRM integration is triggered.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 text-[#0B1120]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-8">
            {sent ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#3150FF]" />
                <h2 className="mt-3 font-tech text-2xl font-bold text-[#0B1120]">
                  Demo Request Received
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  A PulseFlow Solutions Engineer would send a calendar invite
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-sm bg-[#3150FF] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Work Name *" className="h-11 rounded-xs border border-slate-300 bg-white px-4 text-sm text-[#0B1120] outline-none focus:border-[#3150FF]" />
                  <input required type="email" placeholder="Work Email *" className="h-11 rounded-xs border border-slate-300 bg-white px-4 text-sm text-[#0B1120] outline-none focus:border-[#3150FF]" />
                </div>
                <input required placeholder="Company Name *" className="h-11 w-full rounded-xs border border-slate-300 bg-white px-4 text-sm text-[#0B1120] outline-none focus:border-[#3150FF]" />
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your current CRM / analytics stack..."
                  className="w-full rounded-xs border border-slate-300 bg-white p-4 text-sm text-[#0B1120] outline-none focus:border-[#3150FF]"
                />
                <button
                  type="submit"
                  className="h-12 w-full rounded-sm bg-[#3150FF] text-sm font-semibold text-white transition hover:bg-[#1D329E]"
                >
                  Request Live Demo
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
