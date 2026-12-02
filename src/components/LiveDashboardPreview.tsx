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
    <div className="rounded-lg border border-white/15 bg-[#0D1638] p-5 shadow-2xl sm:p-6">
      {/* Window Topbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#67EEF9]" />
          <span className="ml-2 text-xs font-medium text-slate-400">
            pulseflow.app / workspace / live
          </span>
        </div>

        <div className="flex gap-1 rounded-sm bg-[#060A24] p-1">
          {(Object.keys(VIEWS) as Array<keyof typeof VIEWS>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-xs px-3 py-1.5 text-xs font-semibold transition ${
                tab === key
                  ? "bg-[#3150FF] text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {VIEWS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
        {[current.kpi1, current.kpi2, current.kpi3].map((k, i) => (
          <div
            key={k.title}
            className="rounded-md border border-white/10 bg-[#060A24]/70 p-4"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{k.title}</span>
              {i === 0 ? (
                <TrendingUp className="h-4 w-4 text-[#67EEF9]" />
              ) : i === 1 ? (
                <Zap className="h-4 w-4 text-[#3150FF]" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-[#67EEF9]" />
              )}
            </div>
            <div className="mt-2 font-tech text-2xl font-bold text-white">
              {k.value}
            </div>
            <div className="mt-1 text-xs font-medium text-[#67EEF9]">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Bar Chart + Live Stream */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="rounded-md border border-white/10 bg-[#060A24]/60 p-4 lg:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            7-Week Velocity Index
          </div>
          <div className="mt-5 flex h-32 items-end gap-2.5">
            {current.bars.map((val, idx) => (
              <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <div
                  className="w-full rounded-t-xs bg-gradient-to-t from-[#3150FF] to-[#67EEF9] transition-all duration-500"
                  style={{ height: `${val}%` }}
                />
                <span className="text-[10px] text-slate-400">W{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-white/10 bg-[#060A24]/60 p-4 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Live Autonomous Events
          </div>
          <ul className="mt-3.5 space-y-2.5">
            {current.events.map((ev) => (
              <li
                key={ev}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67EEF9]" />
                <span>{ev}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
