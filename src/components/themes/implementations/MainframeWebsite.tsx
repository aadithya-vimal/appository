"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Database, Server } from "lucide-react";

export const MainframeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#001000] text-[#00FF33] font-mono selection:bg-[#00FF33] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00FF33] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // IBM-3270
        </a>
      )}

      {/* 3270 CRT terminal scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,51,0.02)_50%,rgba(0,0,0,0.6)_50%)] bg-[size:100%_4px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        {/* 3270 Display Header */}
        <div className="border-2 border-[#00FF33]/60 bg-[#001800] p-6 space-y-3 shadow-[0_0_25px_rgba(0,255,51,0.2)]">
          <div className="flex justify-between items-center text-xs font-bold border-b border-[#00FF33]/30 pb-2">
            <span>IBM z16 ENTERPRISE SERVER // CICS TRANSACTION MONITOR</span>
            <span>EBCDIC CP-037</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-[#00FF33]">
            Mainframe System/370
          </h1>

          <p className="text-xs text-[#00FF33]/80 max-w-xl leading-relaxed">
            Batch JCL spool dispatch, VSAM KSDS indexed datasets, DB2 relational subsystem locks, and RACF security profile authorization.
          </p>
        </div>

        {/* JCL Batch Stream Box */}
        <div className="border-2 border-[#00FF33]/40 bg-[#000C00] p-6 space-y-3 text-xs font-mono">
          <div className="text-[11px] text-[#00FF33]/60 border-b border-[#00FF33]/20 pb-2 flex justify-between">
            <span>//BATCHJOB &nbsp;JOB (ACCT01),'FINANCIAL RECON',CLASS=A,MSGCLASS=X</span>
            <span>JES2 SPOOL NO. 4821</span>
          </div>

          <div className="space-y-1 text-[12px] leading-relaxed">
            <div>//STEP010 &nbsp;EXEC PGM=SORT,REGION=0M</div>
            <div>//SORTIN &nbsp;&nbsp;DD DSN=PROD.LEDGER.DAILY.DATA,DISP=SHR</div>
            <div>//SORTOUT &nbsp;DD DSN=PROD.LEDGER.SORTED.MASTER,DISP=(NEW,CATLG,DELETE),</div>
            <div>// &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;SPACE=(CYL,(50,10),RLSE),UNIT=SYSDA</div>
            <div>//SYSIN &nbsp;&nbsp;&nbsp;DD *</div>
            <div>&nbsp;SORT FIELDS=(1,16,CH,A,24,8,PD,D)</div>
            <div>&nbsp;INCLUDE COND=(40,2,CH,EQ,C'TX')</div>
            <div>/*</div>
          </div>
        </div>

        {/* CICS Subsystem KPI Counters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "142,000 TPS", label: "CICS Transactions", sub: "Peak Batch Throughput" },
            { metric: "0.001 MS", label: "Average Response", sub: "Memory-Resident Queue" },
            { metric: "100.000%", label: "Hardware Availability", sub: "Parallel Sysplex Clustered" },
            { metric: "99.4% CPU", label: "zIIP Co-Processor", sub: "Java & XML Offload" },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-[#001800] border border-[#00FF33]/40 space-y-1">
              <span className="text-[10px] text-[#00FF33]/60 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-[#00FF33]/70">{item.sub}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#00FF33]/30 pt-3 flex justify-between text-xs text-[#00FF33]/50">
          <span>OPERATOR KEYPAD: PF1=HELP &nbsp;PF3=EXIT &nbsp;PF7=UP &nbsp;PF8=DOWN &nbsp;ENTER=EXEC</span>
          <span>READY FOR INPUT</span>
        </footer>
      </div>
    </div>
  );
};
