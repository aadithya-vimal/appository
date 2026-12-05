"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Archive, 
  Search, 
  FileText, 
  ShieldCheck, 
  Download, 
  Hash, 
  Database, 
  Clock, 
  ExternalLink,
  Lock,
  Layers
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface OnlineArchiveProps {
  isStandalone?: boolean;
}

export const SovereignMediaOnlineArchiveWebsite: React.FC<OnlineArchiveProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(0);

  const archiveRecords = [
    {
      id: "ARC-1971-08",
      title: "Declassified Bretton Woods Monetary Telemetry",
      date: "August 15, 1971",
      category: "Macroeconomic Geopolitics",
      fileType: "PDF / OCR Text / Audio",
      size: "42.8 MB",
      sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      arweaveId: "ar://984X-Km84zL10qP_Vw",
      summary: "Complete declassified transcripts of executive meetings terminating international gold-dollar convertibility.",
      verified: true
    },
    {
      id: "ARC-1989-11",
      title: "CERN HyperText Project Initial Proposals (Tim Berners-Lee)",
      date: "March 12, 1989",
      category: "Computer Science & Protocols",
      fileType: "PostScript / Source Code",
      size: "8.4 MB",
      sha256: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
      arweaveId: "ar://cern-v01-hypertext-genesis",
      summary: "The foundational memo titled 'Information Management: A Proposal', outlining the World Wide Web architecture.",
      verified: true
    },
    {
      id: "ARC-1969-07",
      title: "Apollo 11 AGC (Apollo Guidance Computer) Source Code",
      date: "July 20, 1969",
      category: "Aerospace Avionics",
      fileType: "Assembly (LUMENARY 099)",
      size: "14.2 MB",
      sha256: "ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
      arweaveId: "ar://apollo11-agc-complete-source",
      summary: "Complete assembly code reconstructed from original MIT Instrumentation Lab paper printouts.",
      verified: true
    }
  ];

  const filtered = archiveRecords.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`relative min-h-screen bg-[#0e1117] text-neutral-200 font-mono antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="online-archive" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b border-neutral-800 bg-[#161b22] px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-neutral-800 border border-neutral-700 rounded flex items-center justify-center text-cyan-400">
            <Archive className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase">
              SOVEREIGN MEDIA ONLINE ARCHIVE
            </h1>
            <p className="text-[10px] text-neutral-400 uppercase">IMMUTABLE PERMANENT ARWEAVE &amp; IPFS REPOSITORY</p>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-xs text-neutral-400">
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>P2P SWARM HEALTH: 100%</span>
          </span>
          <span>TOTAL INDEXED: 1.4M DOCS</span>
        </div>

        <button className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded transition-all">
          SUBMIT RECORD
        </button>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Search & Filter Header */}
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search declassified manuscripts, protocols, SHA-256 checksums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#161b22] border border-neutral-800 rounded-lg pl-11 pr-4 py-3 text-xs text-neutral-200 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Selected Document Details Box */}
        <section className="border border-neutral-800 bg-[#161b22] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-neutral-800 pb-4">
            <div>
              <span className="text-xs text-cyan-400 font-bold bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                {archiveRecords[selectedRecord].id}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">
                {archiveRecords[selectedRecord].title}
              </h2>
            </div>

            <button className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs font-bold text-neutral-200 rounded flex items-center space-x-2">
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD ARCHIVE ({archiveRecords[selectedRecord].size})</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-neutral-500">CATEGORY:</span>
              <div className="text-neutral-300 font-semibold">{archiveRecords[selectedRecord].category}</div>
            </div>
            <div className="space-y-1">
              <span className="text-neutral-500">ORIGINAL DATE:</span>
              <div className="text-neutral-300 font-semibold">{archiveRecords[selectedRecord].date}</div>
            </div>
            <div className="space-y-1 md:col-span-2">
              <span className="text-neutral-500">CRYPTOGRAPHIC SHA-256 CHECKSUM:</span>
              <div className="text-[11px] text-emerald-400 font-mono bg-black/60 p-2 rounded border border-neutral-800 break-all">
                {archiveRecords[selectedRecord].sha256}
              </div>
            </div>
          </div>

          <div className="p-4 bg-neutral-900/60 rounded-lg border border-neutral-800 text-xs text-neutral-300 leading-relaxed">
            {archiveRecords[selectedRecord].summary}
          </div>
        </section>

        {/* Records Table */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider">
            Document Catalog ({filtered.length} matching)
          </h3>

          <div className="space-y-2">
            {filtered.map((rec, idx) => (
              <div
                key={rec.id}
                onClick={() => setSelectedRecord(idx)}
                className={`p-4 rounded-lg border cursor-pointer transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 ${
                  selectedRecord === idx
                    ? "bg-neutral-900 border-cyan-500 ring-1 ring-cyan-500/40"
                    : "bg-[#161b22] border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-cyan-400 font-bold">{rec.id}</span>
                    <span className="text-neutral-500">•</span>
                    <span className="text-neutral-400">{rec.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">{rec.title}</h4>
                </div>

                <div className="text-xs text-neutral-500 font-mono">
                  {rec.size}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="online-archive" footerNote={"© 2026 SOVEREIGN MEDIA ARCHIVE // ZERO-KNOWLEDGE DISTRIBUTED PERSISTENCE"} />
    </div>
  );
};
