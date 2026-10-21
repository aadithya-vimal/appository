"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface Web20WebsiteProps {
  isStandalone?: boolean;
}

const tabs = ["FEATURES", "SCREENSHOTS", "COMMUNITY"] as const;

const badges = [
  { label: "WEB 2.0", tone: "from-[#FF7A00] to-[#E65100] text-white" },
  { label: "AJAX READY", tone: "from-[#2B78E4] to-[#124B97] text-white" },
  { label: "RSS 2.0", tone: "from-[#FF9800] to-[#E65100] text-white" },
  { label: "VALID XHTML", tone: "from-white to-[#D9ECF7] text-[#1E3A5F] border border-[#B0C8D8]" },
  { label: "BETA", tone: "from-[#7ED957] to-[#4EA626] text-white" },
  { label: "MASHUP", tone: "from-[#B14BF4] to-[#7B1FD4] text-white" },
  { label: "PODCAST", tone: "from-[#F25C54] to-[#C93A33] text-white" },
  { label: "SOCIAL BOOKMARK", tone: "from-white to-[#E8F2FA] text-[#2B78E4] border border-[#B0C8D8]" },
];

const features = [
  { tag: "AESTHETIC 01", title: "Aqua Glass Highlights", desc: "Semi-circular white gradient sheen simulating high-gloss convex plastic.", accent: "text-[#FF7A00]" },
  { tag: "AESTHETIC 02", title: "Drop Shadow Diffusion", desc: "Generous soft blur offsets giving cards cheerful dimensional buoyancy.", accent: "text-[#2B78E4]" },
  { tag: "AESTHETIC 03", title: "Giant Pill Radii", desc: "9999px fully rounded border radiuses welcoming user clicks with friendly touch.", accent: "text-[#7ED957]" },
];

export const Web20Website: React.FC<Web20WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("FEATURES");

  return (
    <div className="relative min-h-screen w-full bg-[#EBF4FA] text-[#1E3A5F] font-sans selection:bg-[#7ED957] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-1.5 rounded-full bg-gradient-to-b from-[#7ED957] to-[#55AE2B] border-2 border-white text-white text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
        >
          ← APPOSITORY // WEB 2.0
        </a>
      )}

      <div className="absolute inset-0 bg-[linear-gradient(45deg,#D9ECF7_25%,transparent_25%,transparent_50%,#D9ECF7_50%,#D9ECF7_75%,transparent_75%,transparent)] bg-[size:20px_20px] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8 pt-14">
        <header className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-b from-white via-[#F0F8FF] to-[#D9ECF7] border-4 border-white shadow-[0_15px_30px_rgba(30,58,95,0.15)] flex flex-col sm:flex-row sm:items-end gap-6">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-gradient-to-b from-[#FF7A00] to-[#E65100] text-white text-[11px] font-extrabold uppercase shadow-sm border border-white">
                BETA · INVITE ONLY
              </span>
              <span className="text-[11px] text-[#4A6984] font-bold">3,482 users already joined</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-[#2B78E4] to-[#124B97] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
              Glossy Deliciousness
            </h1>
            <p className="text-xs sm:text-sm text-[#4A6984] max-w-xl leading-relaxed">
              Aqua glass pill buttons, diagonal reflections, high-saturation gradients, oversized rounded corners, and cheerful social bookmarking badges.
            </p>
          </div>
          <button className="shrink-0 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#7ED957] via-[#65C93A] to-[#4EA626] border-2 border-white text-white font-extrabold text-sm uppercase tracking-wider shadow-[0_6px_14px_rgba(78,166,38,0.4)] hover:brightness-105 active:translate-y-0.5 transition-all">
            SIGN UP FOR FREE ▶
          </button>
        </header>

        <div className="flex flex-wrap justify-center gap-2">
          {badges.map((b) => (
            <span
              key={b.label}
              className={`px-3.5 py-1.5 rounded-full bg-gradient-to-b ${b.tone} text-[10px] font-extrabold uppercase tracking-wider shadow-[0_3px_6px_rgba(0,0,0,0.15)] border border-white`}
            >
              {b.label}
            </span>
          ))}
        </div>

        <div className="rounded-[28px] bg-white border-4 border-white shadow-[0_15px_30px_rgba(30,58,95,0.12)] overflow-hidden">
          <div className="flex gap-1 px-4 pt-4 bg-gradient-to-b from-[#F0F8FF] to-white border-b-2 border-[#D9ECF7]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 sm:px-7 pt-3 pb-3 rounded-t-2xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-white text-[#124B97] shadow-[0_-4px_10px_rgba(30,58,95,0.08)] -mb-0.5 border-2 border-b-white border-[#D9ECF7]"
                    : "bg-gradient-to-b from-[#EAF3FA] to-[#D2E4F0] text-[#5A7994] border-2 border-transparent hover:from-white"
                }`}
              >
                {activeTab === tab && <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-[#7ED957]" />}
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "FEATURES" && (
              <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
                {features.map((f) => (
                  <div key={f.tag} className="p-5 rounded-2xl bg-gradient-to-b from-white to-[#F4FAFE] border-2 border-[#E3EEF7] shadow-[0_6px_12px_rgba(30,58,95,0.08)] space-y-2">
                    <span className={`text-[10px] font-bold uppercase ${f.accent}`}>{f.tag}</span>
                    <h3 className="font-extrabold text-base text-[#1E3A5F]">{f.title}</h3>
                    <p className="text-xs text-[#5A7994] leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "SCREENSHOTS" && (
              <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                {["DASHBOARD v2.1", "TAG CLOUD VIEW", "AJAX LIVE FEED", "PROFILE CARD"].map((shot, i) => (
                  <div key={shot} className="rounded-2xl border-2 border-[#D9ECF7] overflow-hidden shadow-inner">
                    <div className={`h-32 ${["bg-gradient-to-br from-[#B8E0F5] to-[#7EC4EC]", "bg-gradient-to-br from-[#C8F0B8] to-[#8FD66F]", "bg-gradient-to-br from-[#FFD9A8] to-[#F5A962]", "bg-gradient-to-br from-[#E0C8F5] to-[#B87EE0]"][i]}`} />
                    <div className="px-4 py-2.5 bg-gradient-to-b from-white to-[#F0F6FB] text-xs font-bold text-[#154E7B] uppercase tracking-wider">
                      {shot}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "COMMUNITY" && (
              <div className="space-y-4">
                {[
                  { user: "kevinrose", action: "bookmarked ajax-patterns.org", time: "2 min ago", votes: 128 },
                  { user: "caterina", action: "tagged photos as \"web2.0-design\"", time: "14 min ago", votes: 86 },
                  { user: "zeldman", action: "dug \"CSS Drop Shadows Are The Future\"", time: "1 hr ago", votes: 311 },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-b from-white to-[#F4FAFE] border-2 border-[#E3EEF7]">
                    <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#2B78E4] to-[#124B97] text-white flex items-center justify-center font-black text-xs shrink-0">
                      {c.user.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1E3A5F]">
                        <span className="font-extrabold text-[#E06000]">{c.user}</span> {c.action}
                      </p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">{c.time}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gradient-to-b from-[#FF9000] to-[#E06000] text-white text-[10px] font-black shrink-0">
                      +{c.votes}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <footer className="border-t border-[#CDE0ED] pt-6 flex flex-wrap justify-between gap-2 text-xs text-neutral-400">
          <span>Copyright © 2006 Web 2.0 Era · All Rights Reserved</span>
          <span>Valid XHTML 1.0 Strict · Valid CSS 2.1</span>
        </footer>
      </div>
    </div>
  );
};
