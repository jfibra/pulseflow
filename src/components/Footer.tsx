import Link from "next/link";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060A24] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-[#67EEF9] to-[#3150FF] text-[#060A24]">
                <Activity className="h-4.5 w-4.5 stroke-[2.5]" />
              </div>
              <span className="font-tech text-lg font-bold text-white">
                Pulse<span className="text-[#67EEF9]">Flow</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Autonomous revenue intelligence, workflow orchestration, and
              real-time telemetry for high-velocity SaaS teams.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Portfolio demo SaaS platform — metrics &amp; billing are simulated.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
              Product
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/features" className="hover:text-white">Features</Link></li>
              <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#67EEF9]">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/contact" className="hover:text-white">Start a Project</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
          © 2026 PulseFlow AI Inc. (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
