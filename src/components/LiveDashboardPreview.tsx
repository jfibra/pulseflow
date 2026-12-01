"use client";

import React, { useState } from "react";
import { TrendingUp, Zap, ShieldCheck, CheckCircle2 } from "lucide-react";

const VIEWS = {
  pipeline: {
    label: "Revenue Pipeline",
    kpi1: { title: "Net ARR Forecast", value: "$4.82M", delta: "+24.6%" },
    kpi2: { title: "Pipeline Velocity", value: "18.4 Days", delta: "-31% faster" },
    kpi3: { title: "Win Probability", value: "94.2%", delta: "AI Verified" },
    bars: [42, 58, 51, 74, 68, 86, 94],
    events: [
      "Acme Enterprise ($180k) moved to Contract Review",
      "Auto-routed 14 high-intent trials to EMEA AE pod",
      "Renewal risk alert resolved for Vertex Cloud",
    ],
  },
  automation: {
    label: "AI Automations",
    kpi1: { title: "Runs Today", value: "48,920", delta: "99.98% ok" },
    kpi2: { title: "Hours Saved / Wk", value: "312 hrs", delta: "+18% MoM" },
    kpi3: { title: "Avg Latency", value: "42 ms", delta: "Edge Global" },
    bars: [65, 72, 79, 83, 88, 92, 98],
    events: [
      "CRM -> Billing sync completed in 38ms (0 errors)",
      "AI Lead Enrichment scored 640 inbound signups",
      "Slack Executive Digest dispatched to #rev-ops",
    ],
  },
  forecast: {
    label: "Q4 Forecast",
    kpi1: { title: "Commit Accuracy", value: "97.8%", delta: "+6.4 pts" },
    kpi2: { title: "Expansion MRR", value: "$392K", delta: "+41.2%" },
    kpi3: { title: "Net Retention", value: "128%", delta: "Top Decile" },
    bars: [50, 56, 63, 70, 78, 84, 96],
    events: [
      "Q4 Upside scenario raised by +$320k ARR",
      "Detected 8 expansion signals across Enterprise tier",
      "Board deck KPI snapshot exported automatically",
    ],
  },
};

export function LiveDashboardPreview() {
  const [tab, setTab] = useState<keyof typeof VIEWS>("pipeline");
  const current = VIEWS[tab];

  return (
    <div className="rounded-3xl border border-white/15 bg-[#121216]/95 p-5 shadow-2xl shadow-indigo-500/15 backdrop-blur-xl sm:p-7">
      {/* Window Topbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-xs font-medium text-zinc-400">
            pulseflow.app / workspace / live
          </span>
        </div>

        <div className="flex gap-1.5 rounded-full bg-white/5 p-1">
          {(Object.keys(VIEWS) as Array<keyof typeof VIEWS>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === key
                  ? "bg-[#6366F1] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {VIEWS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[current.kpi1, current.kpi2, current.kpi3].map((k, i) => (
          <div
            key={k.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>{k.title}</span>
              {i === 0 ? (
                <TrendingUp className="h-4 w-4 text-[#22D3EE]" />
              ) : i === 1 ? (
                <Zap className="h-4 w-4 text-[#6366F1]" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
              )}
            </div>
            <div className="mt-2 font-tech text-2xl font-bold text-white">
              {k.value}
            </div>
            <div className="mt-1 text-xs font-medium text-[#22D3EE]">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Bar Chart + Live Stream */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            7-Week Velocity Index
          </div>
          <div className="mt-6 flex h-36 items-end gap-3">
            {current.bars.map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#6366F1] to-[#22D3EE] transition-all duration-500"
                  style={{ height: `${val}%` }}
                />
                <span className="text-[10px] text-zinc-500">W{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Live Autonomous Events
          </div>
          <ul className="mt-4 space-y-3">
            {current.events.map((ev) => (
              <li
                key={ev}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>{ev}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
