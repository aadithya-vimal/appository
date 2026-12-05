"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Activity, 
  Globe2, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Clock, 
  Play, 
  RotateCw, 
  Server,
  Layers,
  Search
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MonitoringSystemProps {
  isStandalone?: boolean;
}

export const SyntheticInfrastructureMonitoringSystemWebsite: React.FC<MonitoringSystemProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedProbe, setSelectedProbe] = useState(0);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [activeRegion, setActiveRegion] = useState("all");

  const probes = [
    {
      id: "PROBE-01",
      name: "Global Checkout API Flow",
      type: "Multi-Step API Transaction",
      endpoint: "https://api.vortex.io/v2/checkout/authorize",
      interval: "Every 60s",
      locations: ["IAD (US-East)", "FRA (EU-Central)", "NRT (AP-Tokyo)", "SYD (AU-Sydney)"],
      uptime: "99.982%",
      p99Latency: "48ms",
      status: "PASSING",
      sslExpiry: "248 Days Remaining",
      steps: ["1. Auth Token Exchange (12ms)", "2. Payment Intent Create (18ms)", "3. Webhook Callback (14ms)"]
    },
    {
      id: "PROBE-02",
      name: "Edge CDN Assets & WASM Modules",
      type: "HTTP Synthetic Ping",
      endpoint: "https://cdn.vortex.io/wasm/runtime.wasm",
      interval: "Every 30s",
      locations: ["Global Anycast (64 PoPs)"],
      uptime: "100.00%",
      p99Latency: "11ms",
      status: "PASSING",
      sslExpiry: "312 Days Remaining",
      steps: ["1. DNS Resolution (2ms)", "2. TLS Handshake (4ms)", "3. TTFB Byte Stream (5ms)"]
    },
    {
      id: "PROBE-03",
      name: "GraphQL WebSocket Subscription Health",
      type: "WebSocket Synthetic Feed",
      endpoint: "wss://realtime.vortex.io/graphql",
      interval: "Every 15s",
      locations: ["IAD (US-East)", "LHR (UK-London)"],
      uptime: "99.890%",
      p99Latency: "84ms",
      status: "DEGRADED",
      sslExpiry: "180 Days Remaining",
      steps: ["1. WS Upgrade Connection (22ms)", "2. Ping-Pong Heartbeat (31ms)", "3. Subscription Stream (31ms)"]
    }
  ];

  const triggerSyntheticRun = () => {
    setIsTestRunning(true);
    setTimeout(() => {
      setIsTestRunning(false);
    }, 1200);
  };

  return (
    <div className={`relative min-h-screen bg-[#0a0d14] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="monitoring-system" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-[#0f1420] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              VORTEX // SYNTHETIC MONITORING ENGINE
            </h1>
            <p className="text-[10px] text-slate-400">GLOBAL PROBE TELEMETRY &amp; API SLI VERIFICATION</p>
          </div>
        </div>

        <button 
          onClick={triggerSyntheticRun}
          disabled={isTestRunning}
          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-black font-bold text-xs rounded transition-all flex items-center space-x-1.5"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isTestRunning ? "animate-spin text-white" : ""}`} />
          <span>{isTestRunning ? "PROBING GLOBAL NODES..." : "RUN INSTANT TEST"}</span>
        </button>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Global Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-[10px] text-slate-500 uppercase">SYNTHETIC UPTIME (30D)</span>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">99.991%</div>
          </div>
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-[10px] text-slate-500 uppercase">AVG GLOBAL P99</span>
            <div className="text-2xl font-black text-cyan-400 mt-0.5">24.6 ms</div>
          </div>
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-[10px] text-slate-500 uppercase">ACTIVE PROBES</span>
            <div className="text-2xl font-black text-white mt-0.5">24 / 24 OK</div>
          </div>
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <span className="text-[10px] text-slate-500 uppercase">GLOBAL LOCATIONS</span>
            <div className="text-2xl font-black text-purple-400 mt-0.5">64 PoPs</div>
          </div>
        </div>

        {/* Selected Probe Detail Card */}
        <section className="border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  {probes[selectedProbe].id}
                </span>
                <span className="text-xs text-slate-400">{probes[selectedProbe].type}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                {probes[selectedProbe].name}
              </h2>
              <div className="text-xs text-slate-400 mt-0.5">{probes[selectedProbe].endpoint}</div>
            </div>

            <div className="text-right font-mono text-xs">
              <span className={`px-3 py-1 rounded font-bold uppercase ${
                probes[selectedProbe].status === "PASSING" ? "bg-emerald-950 text-emerald-400 border border-emerald-700" : "bg-amber-950 text-amber-400 border border-amber-700"
              }`}>
                {probes[selectedProbe].status}
              </span>
              <div className="text-slate-500 mt-1">Check Frequency: {probes[selectedProbe].interval}</div>
            </div>
          </div>

          {/* Steps Timing Waterfall */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase">TRANSACTION EXECUTION TRACE:</span>
            <div className="space-y-1.5">
              {probes[selectedProbe].steps.map((step, i) => (
                <div key={i} className="p-3 bg-slate-950 rounded border border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-300">{step}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">P99 LATENCY</span>
              <div className="text-base font-bold text-cyan-400 mt-0.5">{probes[selectedProbe].p99Latency}</div>
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">SLI UPTIME (30D)</span>
              <div className="text-base font-bold text-emerald-400 mt-0.5">{probes[selectedProbe].uptime}</div>
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">SSL CERTIFICATE STATUS</span>
              <div className="text-base font-bold text-white mt-0.5">{probes[selectedProbe].sslExpiry}</div>
            </div>
          </div>
        </section>

        {/* Probes List */}
        <section className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            All Monitored Endpoints ({probes.length})
          </h3>

          <div className="space-y-2">
            {probes.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => setSelectedProbe(idx)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 ${
                  selectedProbe === idx
                    ? "bg-slate-900 border-emerald-500 ring-1 ring-emerald-500/40"
                    : "bg-slate-900/30 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-emerald-400 font-bold">{p.id}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{p.type}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{p.name}</h4>
                </div>

                <div className="flex items-center space-x-4 text-xs">
                  <span>P99: <strong className="text-cyan-400">{p.p99Latency}</strong></span>
                  <span className="text-emerald-400 font-bold">{p.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="monitoring-system" footerNote={"© 2026 VORTEX SYNTHETIC MONITORING // SLA COMPLIANCE SYSTEM"} />
    </div>
  );
};
