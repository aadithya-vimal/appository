"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckSquare, Plus, Clock, Users, ArrowRight } from "lucide-react";

interface KanbanWebsiteProps {
  isStandalone?: boolean;
}

export const KanbanWebsite: React.FC<KanbanWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F172A] text-[#E2E8F0] font-sans selection:bg-[#3B82F6] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black text-[#38BDF8] border border-slate-700 text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // SPRINT-BOARD
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 rounded-2xl bg-[#1E293B] border border-slate-700 shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest block">
              AGILE DELIVERY PIPELINE · SPRINT 42
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Platform Engineering Kanban
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-slate-700">
            <span>VELOCITY: <strong className="text-emerald-400">48 PTS / SPRINT</strong></span>
          </div>
        </header>

        {/* Kanban Board Columns */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {/* Backlog */}
          <div className="p-4 bg-[#1E293B]/60 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>BACKLOG (2)</span>
              <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px]">P2</span>
            </div>
            <div className="p-4 bg-[#1E293B] rounded-xl border border-slate-700 space-y-2 shadow-sm">
              <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">INFRA-892</span>
              <h4 className="font-bold text-white text-sm">Automate TLS Cert Rotation</h4>
              <p className="text-xs text-slate-400">Integrate HashiCorp Vault with Let's Encrypt ACME API.</p>
            </div>
            <div className="p-4 bg-[#1E293B] rounded-xl border border-slate-700 space-y-2 shadow-sm">
              <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">INFRA-904</span>
              <h4 className="font-bold text-white text-sm">Redis Cluster Resharding</h4>
              <p className="text-xs text-slate-400">Migrate session caches to 6-node distributed cluster.</p>
            </div>
          </div>

          {/* In Flight */}
          <div className="p-4 bg-[#1E293B]/60 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-sky-400">
              <span>IN FLIGHT (1)</span>
              <span className="px-2 py-0.5 bg-sky-950 text-sky-300 rounded text-[10px]">WIP LIMIT 2</span>
            </div>
            <div className="p-4 bg-[#1E293B] rounded-xl border-2 border-sky-500/60 space-y-2 shadow-md">
              <span className="text-[10px] font-mono text-sky-400 font-bold uppercase">CORE-412</span>
              <h4 className="font-bold text-white text-sm">gRPC Stream Multiplexing</h4>
              <p className="text-xs text-slate-300">Implementing HTTP/2 flow control windows across workers.</p>
            </div>
          </div>

          {/* Completed */}
          <div className="p-4 bg-[#1E293B]/60 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-emerald-400">
              <span>DEPLOYED (2)</span>
              <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded text-[10px]">DONE</span>
            </div>
            <div className="p-4 bg-[#1E293B] rounded-xl border border-slate-700 space-y-2 opacity-80">
              <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">AUTH-102</span>
              <h4 className="font-bold text-white text-sm">Passkey WebAuthn Support</h4>
              <p className="text-xs text-slate-400">FIDO2 biometrics rollout complete across all regions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
