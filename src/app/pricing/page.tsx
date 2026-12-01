"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    desc: "For seed-stage teams automating core pipeline workflows.",
    perSeatMonthly: 29,
    perSeatAnnual: 22,
    features: [
      "Up to 25,000 workflow runs / mo",
      "CRM & Slack bi-directional sync",
      "Weekly AI pipeline digest",
      "Email & community support",
    ],
  },
  {
    name: "Growth",
    desc: "For scaling GTM orgs needing predictive AI forecasting.",
    perSeatMonthly: 59,
    perSeatAnnual: 46,
    featured: true,
    features: [
      "Unlimited workflow runs",
      "AI Deal Scoring & Forecast Engine",
      "Snowflake & BigQuery Zero-ETL",
      "Priority 24/7 Slack engineering support",
    ],
  },
  {
    name: "Enterprise",
    desc: "Custom governance, SSO, and dedicated edge clusters.",
    perSeatMonthly: 99,
    perSeatAnnual: 79,
    features: [
      "SAML SSO, SCIM & Audit Logs",
      "EU / US Dedicated Data Residency",
      "99.99% Uptime SLA & TAM",
      "Custom ML model fine-tuning",
    ],
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(20);

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            Transparent Pricing
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold text-white sm:text-5xl">
            Scale With Predictable Seat Pricing
          </h1>

          {/* Billing Toggle + Seat Slider */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-[#121216] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-full bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    !annual ? "bg-[#6366F1] text-white" : "text-zinc-400"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    annual ? "bg-[#6366F1] text-white" : "text-zinc-400"
                  }`}
                >
                  Annual (Save ~22%)
                </button>
              </div>
              <div className="text-sm font-semibold text-white">
                Team Size: <span className="text-[#22D3EE]">{seats} Seats</span>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="mt-5 w-full accent-[#6366F1]"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const unit = annual ? plan.perSeatAnnual : plan.perSeatMonthly;
            const monthlyTotal = unit * seats;
            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border p-8 ${
                  plan.featured
                    ? "border-[#6366F1] bg-gradient-to-b from-indigo-950/50 to-[#121216] shadow-2xl shadow-indigo-500/15"
                    : "border-white/10 bg-[#121216]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-tech text-2xl font-bold text-white">
                      {plan.name}
                    </h2>
                    {plan.featured && (
                      <span className="rounded-full bg-[#22D3EE] px-3 py-0.5 text-[11px] font-bold text-[#09090B]">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">{plan.desc}</p>
                  <div className="mt-6 border-b border-white/10 pb-6">
                    <div className="font-tech text-4xl font-bold text-white">
                      ${monthlyTotal.toLocaleString()}
                      <span className="text-sm font-normal text-zinc-400"> / mo</span>
                    </div>
                    <div className="mt-1 text-xs text-[#22D3EE]">
                      ${unit}/seat × {seats} seats ({annual ? "billed annually" : "billed monthly"})
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-8 flex h-11 w-full items-center justify-center rounded-full text-xs font-semibold uppercase tracking-widest transition ${
                    plan.featured
                      ? "bg-[#6366F1] text-white hover:bg-[#4F46E5]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  Start {plan.name} Trial
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
