"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShieldAlert, AlertOctagon, Terminal, Lock, Activity } from "lucide-react";

export const SocInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  const alerts = [
    { id: "SEC-8041", sev: "CRITICAL", mitre: "T1059.001", src: "192.168.4.12", title: "PowerShell Encoded Command Execution", time: "3m ago" },
    { id: "SEC-8042", sev: "HIGH", mitre: "T1078.004", src: "10.0.84.21", title: "Anomalous Cloud IAM Token Minting", time: "14m ago" },
    { id: "SEC-8043", sev: "MED", mitre: "T1046", src: "172.16.1.99", title: "Internal Subnet SYN Port Sweep", time: "38m ago" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#07090F] text-[#DEE5F2] font-mono selection:bg-[#EF4444] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#EF4444] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-red-600 transition-all shadow-md"
        >
          ← APPOSITORY // SOC-SIEM
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-red-950/60 rounded-2xl bg-[#0D101C] p-6 sm:p-8 space-y-3 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs text-red-400 font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500" /> SOC TIER-2 ANALYST WORKBENCH // SIEM INGEST
            </span>
            <div className="flex items-center gap-2 text-xs text-red-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              INGESTION: 18,400 EPS · 1 ACTIVE INCIDENT
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Security Operations Center
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Real-time endpoint detection and response (EDR) correlation, automated SOAR playbook dispatch, and MITRE ATT&amp;CK lateral movement detection.
          </p>
        </header>

        {/* Security Metric Counters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14 MIN", label: "MTTD (Mean Time To Detect)", sub: "Target < 15m" },
            { metric: "28 MIN", label: "MTTR (Mean Time To Resolve)", sub: "Target < 45m" },
            { metric: "4.2 TB / DAY", label: "Raw Telemetry Volume", sub: "Hot Storage Tier" },
            { metric: "99.8%", label: "Playbook Auto-Triage", sub: "SOAR Automated" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#0D101C] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* High Priority Alerts Table */}
        <div className="border border-slate-800 rounded-xl bg-[#0D101C] p-6 space-y-3">
          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
            <span>ALERT ID &amp; TITLE</span>
            <span>SEVERITY</span>
            <span>MITRE ATT&amp;CK</span>
            <span>TIMESTAMP</span>
          </div>

          {alerts.map((a, i) => (
            <div
              key={i}
              className="flex flex-wrap justify-between items-center text-xs py-2 border-b border-slate-800/60"
            >
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-500 block font-bold">{a.id} · {a.src}</span>
                <span className="font-bold text-white">{a.title}</span>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-black ${
                  a.sev === "CRITICAL"
                    ? "bg-red-950 text-red-400 border border-red-700"
                    : a.sev === "HIGH"
                    ? "bg-amber-950 text-amber-400 border border-amber-700"
                    : "bg-blue-950 text-blue-400 border border-blue-700"
                }`}
              >
                {a.sev}
              </span>
              <span className="text-xs text-slate-400">{a.mitre}</span>
              <span className="text-slate-500 text-[11px]">{a.time}</span>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>DUTY CYBER ANALYST: TIER-2 LEAD</span>
          <span>INCIDENT ESCALATION: PAGERDUTY P1 ENGAGED</span>
        </footer>
      </div>
    </div>
  );
};
