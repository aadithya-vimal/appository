"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Key, Webhook, Activity, Copy, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DeveloperConsoleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C14] text-[#E2E8F0] font-sans selection:bg-[#8B5CF6] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="developer-console" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-violet-900/30 rounded-2xl bg-[#0E1222] p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-violet-900/20 pb-3">
            <span className="text-xs font-mono text-violet-400 uppercase tracking-widest font-bold">
              PROJECT: APPOSITORY-EDGE-ROUTER // PROD-US-EAST
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold">
              API STATUS: 100.0% HEALTHY
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Developer Console
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            API key credentials, inbound webhook triggers, real-time edge invocation logs, and programmatic rate quota configurations.
          </p>

          {/* API Key Box */}
          <div className="p-3 rounded-xl bg-black/40 border border-violet-900/30 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-violet-400" />
              <span className="text-slate-400">sk_live_appository_9a8f27...b83d</span>
            </div>
            <button
              onClick={handleCopy}
              className="px-3 py-1 rounded bg-violet-600/30 text-violet-300 hover:bg-violet-600 hover:text-white transition-colors flex items-center gap-1 text-xs font-bold"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "COPIED" : "COPY KEY"}
            </button>
          </div>
        </header>

        {/* Live Metrics Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "Edge Requests / Min", val: "14,820", sub: "Rate Limit: 20k/m" },
            { label: "p99 Response Latency", val: "28 ms", sub: "Global Edge CDN" },
            { label: "Cache Hit Ratio", val: "94.2%", sub: "Edge KV Cache" },
            { label: "Errors (5xx)", val: "0.00%", sub: "Last 24 Hours" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#0E1222] border border-violet-900/20 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.val}</div>
              <div className="text-[10px] text-violet-300/70 font-mono">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Recent Webhook Events */}
        <div className="border border-violet-900/30 rounded-xl bg-[#0E1222] p-6 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center text-slate-400 border-b border-violet-900/20 pb-2">
            <span>EVENT TYPE</span>
            <span>TARGET ENDPOINT</span>
            <span>STATUS</span>
            <span>TIMESTAMP</span>
          </div>

          {[
            { ev: "theme.published", url: "https://api.appository.dev/hook", code: "200 OK", time: "18ms ago" },
            { ev: "spec.verified", url: "https://audit.appository.dev/v1", code: "200 OK", time: "42ms ago" },
            { ev: "export.created", url: "https://cdn.appository.dev/zip", code: "201 CREATED", time: "110ms ago" },
          ].map((hook, i) => (
            <div key={i} className="flex justify-between items-center text-slate-300 py-1">
              <span className="text-violet-300 font-bold">{hook.ev}</span>
              <span className="text-slate-400 text-[11px] truncate max-w-xs">{hook.url}</span>
              <span className="text-emerald-400 font-bold">{hook.code}</span>
              <span className="text-slate-500 text-[11px]">{hook.time}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="developer-console" />
    </div>
  );
};
