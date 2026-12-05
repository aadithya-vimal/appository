"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  BarChart3, 
  Activity, 
  Server, 
  Cpu, 
  HardDrive, 
  Globe2, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Filter,
  RotateCw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DashboardProps {
  isStandalone?: boolean;
}

export const RealTimeTelemetryMissionDashboardWebsite: React.FC<DashboardProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [timeWindow, setTimeWindow] = useState<"1h" | "6h" | "24h" | "7d">("1h");
  const [cpuLoad, setCpuLoad] = useState(38);
  const [memoryUsage, setMemoryUsage] = useState(64);
  const [networkRps, setNetworkRps] = useState(148200);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 25 + 30));
      setNetworkRps(Math.floor(Math.random() * 20000 + 140000));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const clusters = [
    { name: "us-east-1 (N. Virginia)", nodes: 480, status: "HEALTHY", latency: "12ms", errorRate: "0.001%" },
    { name: "eu-central-1 (Frankfurt)", nodes: 320, status: "HEALTHY", latency: "18ms", errorRate: "0.002%" },
    { name: "ap-northeast-1 (Tokyo)", nodes: 260, status: "HEALTHY", latency: "24ms", errorRate: "0.000%" },
    { name: "sa-east-1 (São Paulo)", nodes: 140, status: "DEGRADED", latency: "84ms", errorRate: "0.140%" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#090d16] text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="dashboard" isStandalone={isStandalone} />
      <div id="hero">
      {/* Dashboard Top Header */}
      <header className="border-b border-slate-800 bg-[#0f172a]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-cyan-500 flex items-center justify-center text-black font-black text-sm">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wide uppercase text-white flex items-center gap-2">
              <span>MISSION CONTROL TELEMETRY</span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30">
                LIVE STREAM
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">GLOBAL DISTRIBUTED COMPUTE INFRASTRUCTURE</p>
          </div>
        </div>

        {/* Time Window Switcher */}
        <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs font-mono">
          {(["1h", "6h", "24h", "7d"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeWindow(t)}
              className={`px-3 py-1 rounded text-xs transition-all ${
                timeWindow === t ? "bg-cyan-500 text-black font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {/* Main Metric Cards Row */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* RPS */}
          <div className="border border-slate-800 bg-slate-900/50 p-5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>TOTAL REQUESTS / SEC</span>
              <Activity className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-black font-mono text-white">
              {networkRps.toLocaleString()} <span className="text-sm font-normal text-slate-400">rps</span>
            </div>
            <div className="text-xs text-emerald-400 font-mono">+12.4% vs last hr</div>
          </div>

          {/* CPU */}
          <div className="border border-slate-800 bg-slate-900/50 p-5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>GLOBAL CPU LOAD</span>
              <Cpu className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-black font-mono text-indigo-400">
              {cpuLoad}%
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-400 h-full rounded-full transition-all duration-300" style={{ width: `${cpuLoad}%` }} />
            </div>
          </div>

          {/* Memory */}
          <div className="border border-slate-800 bg-slate-900/50 p-5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>MEMORY ALLOCATION</span>
              <HardDrive className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black font-mono text-amber-400">
              {memoryUsage}%
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: `${memoryUsage}%` }} />
            </div>
          </div>

          {/* Global Health */}
          <div className="border border-slate-800 bg-slate-900/50 p-5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>SERVICE LEVEL (SLA)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black font-mono text-emerald-400">
              99.994%
            </div>
            <div className="text-xs text-slate-400 font-mono">P99 Latency: 22ms</div>
          </div>
        </div>

        {/* Cluster Status Table */}
        <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>EDGE COMPUTE CLUSTERS</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">4 REGIONS REPORTING</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3">REGION</th>
                  <th className="pb-3">ACTIVE NODES</th>
                  <th className="pb-3">ROUND-TRIP LATENCY</th>
                  <th className="pb-3">ERROR RATE</th>
                  <th className="pb-3">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {clusters.map((c, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-3 font-semibold text-white">{c.name}</td>
                    <td className="py-3 text-slate-300">{c.nodes}</td>
                    <td className="py-3 text-cyan-400">{c.latency}</td>
                    <td className="py-3 text-slate-400">{c.errorRate}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.status === "HEALTHY" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-amber-950 text-amber-400 border border-amber-800"
                      }`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="dashboard" footerNote={"© 2026 REALTIME TELEMETRY ENGINE // DISTRIBUTED HIGH-AVAILABILITY FABRIC"} />
    </div>
  );
};
