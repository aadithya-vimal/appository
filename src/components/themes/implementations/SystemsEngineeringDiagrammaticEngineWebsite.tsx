"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Layers, 
  ArrowRight, 
  Server, 
  Database, 
  Globe2, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Code
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DiagrammaticProps {
  isStandalone?: boolean;
}

export const SystemsEngineeringDiagrammaticEngineWebsite: React.FC<DiagrammaticProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedLayer, setSelectedLayer] = useState<"gateway" | "services" | "storage">("services");

  return (
    <div className={`relative min-h-screen bg-[#0d1117] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="diagrammatic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Diagram Header */}
      <header className="border-b border-slate-800 bg-[#161b22] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              C4.DIAGRAM // SYSTEMS ARCHITECTURE RUNTIME
            </h1>
            <p className="text-[10px] text-slate-400">DISTRIBUTED MULTI-REGION HIGH-AVAILABILITY FABRIC</p>
          </div>
        </div>

        <div className="flex space-x-2 text-xs">
          {(["gateway", "services", "storage"] as const).map(l => (
            <button
              key={l}
              onClick={() => setSelectedLayer(l)}
              className={`px-3 py-1 rounded font-bold uppercase transition-all ${
                selectedLayer === l ? "bg-cyan-500 text-black" : "bg-slate-900 border border-slate-800 text-slate-400"
              }`}
            >
              {l} LAYER
            </button>
          ))}
        </div>
      </header>

      {/* Main Diagram Canvas */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="border border-slate-800 bg-[#0e121a] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
          {/* Edge Ingress Layer */}
          <div className={`p-5 rounded-xl border-2 transition-all ${
            selectedLayer === "gateway" ? "border-cyan-400 bg-cyan-950/20" : "border-slate-800 bg-slate-900/40"
          }`}>
            <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
              <span className="font-bold text-white flex items-center space-x-2">
                <Globe2 className="w-4 h-4 text-cyan-400" />
                <span>EDGE INGRESS &amp; TLS TERMINATION</span>
              </span>
              <span>LATENCY: 4ms</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Cloudflare Anycast DNS</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Envoy Proxy Gateway</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">OAuth2 / OIDC Auth Token Vault</div>
            </div>
          </div>

          {/* Microservices Compute Layer */}
          <div className={`p-5 rounded-xl border-2 transition-all ${
            selectedLayer === "services" ? "border-indigo-400 bg-indigo-950/20" : "border-slate-800 bg-slate-900/40"
          }`}>
            <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
              <span className="font-bold text-white flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                <span>MICROSERVICES COMPUTE RUNTIME</span>
              </span>
              <span>CONTAINERS: K8S CLUSTER</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Order Execution Service (Go)</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Vector Embedding Inference (Rust)</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">GraphQL Gateway Mesh</div>
            </div>
          </div>

          {/* Persistence Layer */}
          <div className={`p-5 rounded-xl border-2 transition-all ${
            selectedLayer === "storage" ? "border-emerald-400 bg-emerald-950/20" : "border-slate-800 bg-slate-900/40"
          }`}>
            <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
              <span className="font-bold text-white flex items-center space-x-2">
                <Database className="w-4 h-4 text-emerald-400" />
                <span>IMMUTABLE STORAGE &amp; VECTOR VAULT</span>
              </span>
              <span>REPLICATION: RAFT CONSENSUS</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">PostgreSQL 16 (Logical Rep)</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Redis Cluster (Cache/PubSub)</div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-center">Qdrant Vector Database</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="diagrammatic" footerNote={"© 2026 C4.DIAGRAM SYSTEMS ARCHITECTURE // IEEE 1471 SYSTEM SPECIFICATION"} />
    </div>
  );
};
