"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Globe, 
  Sparkles, 
  Terminal, 
  Layers, 
  Compass, 
  ExternalLink, 
  Shuffle, 
  Zap, 
  Tv, 
  RotateCcw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NetArtArtifact {
  id: string;
  title: string;
  year: string;
  author: string;
  protocol: string;
  manifesto: string;
}

interface WebArtProps {
  isStandalone?: boolean;
}

export const InternetNetArtHypermediaCollageWebsite: React.FC<WebArtProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeArtifactId, setActiveArtifactId] = useState<string>("ART-01");
  const [hyperGlitch, setHyperGlitch] = useState<boolean>(true);

  const artifacts: NetArtArtifact[] = [
    {
      id: "ART-01",
      title: "HYPERTEXT NARRATIVE COLLISION",
      year: "1996",
      author: "Vuk Ćosić // ASCII Deep",
      protocol: "HTTP/1.0 Hypermedia",
      manifesto: "The browser is not an advertising medium; it is a canvas of unconstrained text vectors and recursive framesets."
    },
    {
      id: "ART-02",
      title: "RECURSIVE IFRAME INFINITY",
      year: "1998",
      author: "Olia Lialina // Teleportacia",
      protocol: "Nested Frameset Protocol",
      manifesto: "My boyfriend came back from the war, and all I got was this 56k dial-up hypermedia loop."
    },
    {
      id: "ART-03",
      title: "CORRUPTED BYTE STREAM COLLAGE",
      year: "2001",
      author: "JODI.org // %20Null",
      protocol: "Malformed HTML4 DTD",
      manifesto: "Syntax errors are the authentic voice of the machine trying to break free from human grammar."
    }
  ];

  const currentArt = artifacts.find((a) => a.id === activeArtifactId) || artifacts[0];

  return (
    <div className={`relative min-h-screen bg-[#000080] text-[#ffff00] font-mono selection:bg-[#ff00ff] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="web-art" isStandalone={isStandalone} />
      <div id="hero">
      {/* 90s Net Art Top Bar */}
      <header className="border-b-4 border-[#c0c0c0] bg-[#c0c0c0] text-black px-4 py-2 flex flex-wrap justify-between items-center text-xs">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-800" />
          <span className="font-bold uppercase tracking-wider">
            NET.ART HYPERMEDIA ARCHIVE // RHIZOME PROTOCOL
          </span>
        </div>
        <div className="flex gap-2 text-[11px]">
          <button 
            onClick={() => setHyperGlitch(!hyperGlitch)}
            className="px-2 py-0.5 bg-[#808080] text-white border-2 border-white shadow font-bold"
          >
            {hyperGlitch ? "GLITCH: ON" : "GLITCH: OFF"}
          </button>
        </div>
      </header>

      {/* Marquee Banner */}
      <div className="bg-[#ff00ff] text-white py-1 px-4 text-xs font-bold uppercase tracking-widest overflow-hidden">
        &bull;&bull;&bull; WELCOME TO THE DIGITAL UNDERGROUND &bull;&bull;&bull; NO COOKIES &bull;&bull;&bull; NO TRACKERS &bull;&bull;&bull; PURE HYPERLINK ART &bull;&bull;&bull;
      </div>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Net Art Visual Box */}
          <div className="lg:col-span-8 bg-black border-4 border-[#00ffff] p-6 space-y-4 shadow-[8px_8px_0px_#ff00ff]">
            <div className="flex justify-between items-center text-xs border-b border-[#00ffff] pb-2">
              <span className="text-[#00ffff] font-bold">{currentArt.id} // {currentArt.year}</span>
              <span className="text-[#ff00ff]">{currentArt.protocol}</span>
            </div>

            <div className="p-6 bg-[#000033] border-2 border-[#ffff00] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#00ffff] tracking-tight">
                  {currentArt.title}
                </h2>
                <div className="text-xs text-[#ff00ff] font-bold">
                  CREATOR: {currentArt.author}
                </div>
                <p className="text-sm text-[#ffff00] leading-relaxed italic pt-2">
                  &ldquo;{currentArt.manifesto}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-dashed border-[#00ffff] text-[11px] text-[#c0c0c0] flex justify-between">
                <span>MIME-TYPE: text/html; charset=iso-8859-1</span>
                <span className="text-[#00ff00] font-bold">[RENDERED RAW]</span>
              </div>
            </div>
          </div>

          {/* Right Net Art Sidebar */}
          <aside className="lg:col-span-4 bg-[#c0c0c0] text-black border-4 border-black p-4 space-y-4 shadow-[6px_6px_0px_#ffff00]">
            <h3 className="font-bold text-xs uppercase border-b-2 border-black pb-1">
              HYPERMEDIA EXHIBITS
            </h3>

            <div className="space-y-2 text-xs">
              {artifacts.map((art) => (
                <button
                  key={art.id}
                  onClick={() => setActiveArtifactId(art.id)}
                  className={`w-full text-left p-2.5 border-2 transition-all ${
                    art.id === activeArtifactId
                      ? "border-black bg-blue-700 text-yellow-300 font-bold"
                      : "border-white bg-[#dfdfdf] hover:bg-white"
                  }`}
                >
                  <div className="text-[10px] uppercase text-black font-mono">{art.year} &bull; {art.id}</div>
                  <div className="font-bold truncate">{art.title}</div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="web-art" />
    </div>
  );
};

export default InternetNetArtHypermediaCollageWebsite;
