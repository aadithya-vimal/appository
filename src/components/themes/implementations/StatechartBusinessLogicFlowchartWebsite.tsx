"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  GitBranch, 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Sparkles,
  ShieldCheck
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FlowchartProps {
  isStandalone?: boolean;
}

export const StatechartBusinessLogicFlowchartWebsite: React.FC<FlowchartProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [currentState, setCurrentState] = useState<"idle" | "validating" | "processing" | "completed">("processing");

  return (
    <div className={`relative min-h-screen bg-[#0d1017] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="flowchart" isStandalone={isStandalone} />
      <div id="hero">
      {/* Flowchart Header */}
      <header className="border-b border-slate-800 bg-[#161b26] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-emerald-500 text-black flex items-center justify-center font-bold text-xs">
            <GitBranch className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              STATEFLOW // BUSINESS LOGIC FLOWCHART
            </h1>
            <p className="text-[10px] text-slate-400">FINANCIAL CLEARING &amp; SETTLEMENT STATE MACHINE</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentState("idle")}
            className="px-3 py-1 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded text-xs text-slate-300 flex items-center space-x-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>
        </div>
      </header>

      {/* Main Flowchart Node Pipeline */}
      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="border border-slate-800 bg-[#0e121a] rounded-2xl p-8 min-h-[440px] flex flex-col justify-between shadow-2xl space-y-6">
          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>STATECHART ID: #FSM-SETTLEMENT-V4</span>
            <span className="text-emerald-400 font-bold uppercase">CURRENT ACTIVE: [{currentState}]</span>
          </div>

          {/* Sequential Flow Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 my-auto">
            {/* Step 1 */}
            <div 
              onClick={() => setCurrentState("idle")}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                currentState === "idle" ? "border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-400/40" : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <div className="text-[10px] text-slate-500 font-bold">STATE 01</div>
              <h4 className="text-xs font-bold text-white mt-1">IDLE / INTAKE</h4>
              <p className="text-[10px] text-slate-400 mt-2">Payload ingress validated</p>
            </div>

            {/* Step 2 */}
            <div 
              onClick={() => setCurrentState("validating")}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                currentState === "validating" ? "border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-400/40" : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <div className="text-[10px] text-slate-500 font-bold">STATE 02</div>
              <h4 className="text-xs font-bold text-white mt-1">KYC / AML CHECK</h4>
              <p className="text-[10px] text-slate-400 mt-2">Risk evaluation filter</p>
            </div>

            {/* Step 3 */}
            <div 
              onClick={() => setCurrentState("processing")}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                currentState === "processing" ? "border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-400/40" : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <div className="text-[10px] text-slate-500 font-bold">STATE 03</div>
              <h4 className="text-xs font-bold text-white mt-1">LEDGER COMMIT</h4>
              <p className="text-[10px] text-slate-400 mt-2">Atomic double-entry</p>
            </div>

            {/* Step 4 */}
            <div 
              onClick={() => setCurrentState("completed")}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                currentState === "completed" ? "border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-400/40" : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <div className="text-[10px] text-slate-500 font-bold">STATE 04</div>
              <h4 className="text-xs font-bold text-white mt-1">FINALIZED</h4>
              <p className="text-[10px] text-slate-400 mt-2">Receipt dispatched</p>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-slate-500 bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <span>TRANSITION GUARD: IS_SOLVENT(USER) == TRUE</span>
            <button 
              onClick={() => {
                if (currentState === "idle") setCurrentState("validating");
                else if (currentState === "validating") setCurrentState("processing");
                else if (currentState === "processing") setCurrentState("completed");
                else setCurrentState("idle");
              }}
              className="px-3 py-1 bg-emerald-500 text-black font-bold uppercase rounded"
            >
              STEP TRANSITION &rarr;
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="flowchart" footerNote={"© 2026 STATEFLOW ORCHESTRATION // DETERMINISTIC FINITE AUTOMATA RUNTIME"} />
    </div>
  );
};
