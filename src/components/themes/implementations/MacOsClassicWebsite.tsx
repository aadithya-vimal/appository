"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Folder, HardDrive, Trash2, Apple } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MacOsClassicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#808080] text-black font-mono selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="mac-os-classic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Classic Mac Menu Bar */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-[#DDDDDD] border-b-2 border-black px-4 py-1 flex items-center justify-between text-xs font-bold shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-sm font-black"></span>
            <span className="hover:bg-black hover:text-white px-1 cursor-pointer">File</span>
            <span className="hover:bg-black hover:text-white px-1 cursor-pointer">Edit</span>
            <span className="hover:bg-black hover:text-white px-1 cursor-pointer">View</span>
            <span className="hover:bg-black hover:text-white px-1 cursor-pointer">Special</span>
          </div>
          <span className="text-[11px]">10:35 AM · Finder</span>
        </div>

        {/* Platinum Window */}
        <div className="border-2 border-black rounded-t-lg bg-[#DDDDDD] shadow-[6px_6px_0px_rgba(0,0,0,0.4)] overflow-hidden">
          {/* Pinstripe Title Bar */}
          <div className="h-6 bg-[repeating-linear-gradient(to_bottom,#000,#000_1px,#DDD_1px,#DDD_3px)] flex items-center justify-between px-2 border-b-2 border-black">
            <div className="w-3.5 h-3.5 bg-white border border-black" />
            <span className="bg-[#DDDDDD] px-3 text-xs font-bold">Macintosh HD</span>
            <div className="w-3.5 h-3.5 bg-white border border-black" />
          </div>

          {/* Window Info Header */}
          <div className="bg-white border-b border-black px-4 py-1 text-[11px] flex justify-between text-neutral-600">
            <span>4 items</span>
            <span>142.8 MB in disk</span>
            <span>58.4 MB available</span>
          </div>

          {/* Desktop Folder Icons Grid */}
          <div className="p-8 bg-white min-h-[300px] grid grid-cols-2 sm:grid-cols-4 gap-8 text-center text-xs">
            {[
              { name: "System Folder", icon: "system" },
              { name: "Applications", icon: "folder" },
              { name: "HyperCard Stacks", icon: "folder" },
              { name: "Read Me First", icon: "doc" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 cursor-pointer group">
                <div className="w-12 h-10 bg-[#DDDDDD] border-2 border-black rounded-sm flex items-center justify-center group-hover:bg-black group-hover:text-white">
                  <Folder className="w-6 h-6" />
                </div>
                <span className="px-1 group-hover:bg-black group-hover:text-white">{item.name}</span>
              </div>
            ))}
          </div>

          {/* Platinum Status Bar */}
          <div className="bg-[#DDDDDD] border-t border-black px-4 py-1.5 flex justify-between items-center text-[11px]">
            <span>Macintosh System Software 7.5.3</span>
            <span>Motorola 68040 // 33 MHz</span>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="mac-os-classic" />
    </div>
  );
};
