'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Building, ShieldCheck, FileCheck, Search, Users, AlertCircle, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CivicService {
  id: string;
  name: string;
  category: string;
  turnaround: string;
  fee: string;
  status: 'Online Service' | 'In-Person Required';
  icon: string;
}

const SERVICES: CivicService[] = [
  { id: 'cs1', name: 'Digital Identity & Passkey Renewal', category: 'Citizen Registry', turnaround: 'Instant (2 min)', fee: '$0.00', status: 'Online Service', icon: '🪪' },
  { id: 'cs2', name: 'Municipal Property Land Title Search', category: 'Urban Planning', turnaround: '1 Business Day', fee: '$15.00', status: 'Online Service', icon: '📑' },
  { id: 'cs3', name: 'Clean Energy Microgrid Permit Filing', category: 'Environment & Works', turnaround: '3-5 Days', fee: '$45.00', status: 'Online Service', icon: '⚡' },
  { id: 'cs4', name: 'Voter Registration & Balloting Verification', category: 'Electoral Services', turnaround: 'Instant', fee: '$0.00', status: 'Online Service', icon: '🗳️' },
];

export const CivicPublicServicePortalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = SERVICES.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-[#F4F6F8] text-slate-900 font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="government" isStandalone={isStandalone} />
      <div id="hero">
      {/* Official Gov Header */}
      <div className="bg-[#0B1E3B] text-slate-200 text-xs px-6 py-2 flex items-center justify-between border-b border-blue-900">
        <span className="flex items-center gap-1 font-semibold">
          🏛️ Official Public Digital Portal of the Commonwealth
        </span>
        <span className="text-slate-400">Secure .gov Infrastructure</span>
      </div>

      <header className=" bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#0B1E3B] text-white flex items-center justify-center font-bold text-sm">
                GOV
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-[#0B1E3B]">
                  CIVIC ACCESS PORTAL
                </h1>
                <p className="text-xs text-slate-500">Public Digital Infrastructure & Resident Services</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 size={13} /> All Systems Operational
            </span>
          </div>
        </div>
      </header>

      {/* Main Government Portal */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Search Banner */}
        <section className="bg-[#0B1E3B] rounded-2xl p-8 md:p-12 text-white shadow-lg space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-900/60 text-blue-200 text-xs font-semibold border border-blue-700">
            <ShieldCheck size={14} /> Verified Public Registry
          </span>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight max-w-2xl">
            Access public records, license applications, and municipal filings.
          </h2>
          <div className="max-w-xl relative">
            <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search services (e.g. Identity, Permits, Taxes, Voting)..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-lg bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>
        </section>

        {/* Services Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0B1E3B] flex items-center gap-2">
              <Building size={20} className="text-blue-700" /> Public Service Directory ({filteredServices.length})
            </h3>
            <span className="text-xs text-slate-500">Zero-barrier accessible citizen interface</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredServices.map(srv => (
              <div
                key={srv.id}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-400 shadow-xs transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-blue-700">{srv.category}</span>
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono text-[11px]">
                      {srv.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-3xl">{srv.icon}</span>
                    <h4 className="text-base font-bold text-slate-900">{srv.name}</h4>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Turnaround: <strong className="text-slate-800">{srv.turnaround}</strong></span>
                  <button className="px-4 py-1.5 rounded bg-[#0B1E3B] text-white font-semibold hover:bg-blue-900 transition-colors">
                    Start Filing ({srv.fee})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="government" footerNote={"Department of Public Administration • Open Data & Accessibility Compliant (WCAG AAA) • Theme: Government"} />
    </div>
  );
};
