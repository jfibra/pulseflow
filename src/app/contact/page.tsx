"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            Live Walkthrough
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold text-white">
            Book a Product Demo
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Portfolio demo form — no external CRM integration is triggered.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#121216] p-8">
          {sent ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#22D3EE]" />
              <h2 className="mt-3 font-tech text-2xl font-bold text-white">
                Demo Request Received
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                A PulseFlow Solutions Engineer would send a calendar invite
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-full bg-[#6366F1] px-6 py-2.5 text-xs font-semibold text-white"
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
                <input required placeholder="Work Name *" className="h-11 rounded-xl border border-white/15 bg-[#09090B] px-4 text-sm text-white outline-none focus:border-[#6366F1]" />
                <input required type="email" placeholder="Work Email *" className="h-11 rounded-xl border border-white/15 bg-[#09090B] px-4 text-sm text-white outline-none focus:border-[#6366F1]" />
              </div>
              <input required placeholder="Company Name *" className="h-11 w-full rounded-xl border border-white/15 bg-[#09090B] px-4 text-sm text-white outline-none focus:border-[#6366F1]" />
              <textarea
                rows={4}
                required
                placeholder="Tell us about your current CRM / analytics stack..."
                className="w-full rounded-xl border border-white/15 bg-[#09090B] p-4 text-sm text-white outline-none focus:border-[#6366F1]"
              />
              <button
                type="submit"
                className="h-12 w-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-sm font-semibold text-white"
              >
                Request Live Demo
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
