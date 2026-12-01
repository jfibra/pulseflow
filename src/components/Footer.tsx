import Link from "next/link";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#22D3EE]" />
              <span className="font-tech text-lg font-bold text-white">
                PulseFlow AI
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Autonomous revenue intelligence, workflow orchestration, and
              real-time telemetry for high-velocity SaaS teams.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Portfolio demo SaaS product — metrics &amp; billing are simulated.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Product
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/features" className="hover:text-white">Features</Link></li>
              <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/contact" className="hover:text-white">Book Demo</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-zinc-500">
          © 2026 PulseFlow AI Inc. (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
