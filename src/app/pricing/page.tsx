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
    <div>
      <section className="bg-gradient-to-b from-[#060A24] to-[#13226B] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
            Transparent Pricing
          </span>
          <h1 className="mt-2 font-tech text-4xl font-bold sm:text-5xl">
            Scale With Predictable Seat Pricing
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Adjust team size and billing cadence to estimate your monthly plan.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 text-[#0B1120]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-md border border-slate-200 bg-[#F8FAFC] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-sm border border-slate-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className={`rounded-xs px-4 py-1.5 text-xs font-semibold ${
                    !annual ? "bg-[#3150FF] text-white" : "text-slate-600"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className={`rounded-xs px-4 py-1.5 text-xs font-semibold ${
                    annual ? "bg-[#3150FF] text-white" : "text-slate-600"
                  }`}
                >
                  Annual (Save ~22%)
                </button>
              </div>
              <div className="text-sm font-semibold text-[#0B1120]">
                Team Size: <span className="text-[#3150FF]">{seats} Seats</span>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="mt-5 w-full accent-[#3150FF]"
            />
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const unit = annual ? plan.perSeatAnnual : plan.perSeatMonthly;
              const monthlyTotal = unit * seats;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-md border p-8 ${
                    plan.featured
                      ? "border-[#3150FF] bg-[#0B132B] text-white shadow-xl"
                      : "border-slate-200 bg-white text-[#0B1120]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="font-tech text-2xl font-bold">{plan.name}</h2>
                      {plan.featured && (
                        <span className="rounded-xs bg-[#67EEF9] px-2.5 py-0.5 text-[11px] font-bold text-[#060A24]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className={`mt-2 text-sm ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>
                      {plan.desc}
                    </p>
                    <div className={`mt-6 border-b pb-6 ${plan.featured ? "border-white/15" : "border-slate-200"}`}>
                      <div className="font-tech text-4xl font-bold">
                        ${monthlyTotal.toLocaleString()}
                        <span className={`text-sm font-normal ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>
                          {" "}/ mo
                        </span>
                      </div>
                      <div className={`mt-1 text-xs font-semibold ${plan.featured ? "text-[#67EEF9]" : "text-[#3150FF]"}`}>
                        ${unit}/seat × {seats} seats ({annual ? "billed annually" : "billed monthly"})
                      </div>
                    </div>
                    <ul className={`mt-6 space-y-3 text-sm ${plan.featured ? "text-slate-200" : "text-slate-700"}`}>
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5">
                          <Check className={`h-4 w-4 shrink-0 ${plan.featured ? "text-[#67EEF9]" : "text-[#3150FF]"}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className={`mt-8 flex h-11 w-full items-center justify-center rounded-sm text-xs font-bold uppercase tracking-wider transition ${
                      plan.featured
                        ? "bg-[#67EEF9] text-[#060A24] hover:bg-white"
                        : "bg-[#3150FF] text-white hover:bg-[#1D329E]"
                    }`}
                  >
                    Start {plan.name} Trial
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
