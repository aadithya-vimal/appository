"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Monitor, HardDrive, Folder, X, Minus, Square } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface WindowsClassicWebsiteProps {
  isStandalone?: boolean;
}

export const WindowsClassicWebsite: React.FC<WindowsClassicWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeItem, setActiveItem] = useState("C:\\");

  return (
    <div className="relative min-h-screen w-full bg-[#008080] text-black font-sans selection:bg-[#000080] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="windows-classic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-3xl mx-auto space-y-4">
        {/* Windows 95 Window Frame */}
        <div className="bg-[#C0C0C0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black p-1 shadow-[4px_4px_0px_#00000088]">
          {/* Active Title Bar */}
          <div className="bg-[#000080] text-white px-2 py-1 flex items-center justify-between font-bold text-xs">
            <div className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              <span>C:\WINDOWS\EXPLORER.EXE · Appository Desktop</span>
            </div>
            <div className="flex gap-1">
              <button className="w-4 h-4 bg-[#C0C0C0] text-black border border-white border-r-black border-b-black text-[9px] font-bold flex items-center justify-center">_</button>
              <button className="w-4 h-4 bg-[#C0C0C0] text-black border border-white border-r-black border-b-black text-[9px] font-bold flex items-center justify-center">□</button>
              <button className="w-4 h-4 bg-[#C0C0C0] text-black border border-white border-r-black border-b-black text-[9px] font-bold flex items-center justify-center">X</button>
            </div>
          </div>

          {/* Menu Bar */}
          <div className="flex gap-4 px-2 py-1 text-xs border-b border-[#808080] text-black">
            <span className="underline cursor-pointer">F</span>ile
            <span className="underline cursor-pointer">E</span>dit
            <span className="underline cursor-pointer">V</span>iew
            <span className="underline cursor-pointer">H</span>elp
          </div>

          {/* Sunken Workspace */}
          <div className="bg-white border-t-2 border-l-2 border-[#808080] border-b-2 border-r-2 border-white p-6 min-h-[260px] space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-black">
              Welcome to 32-Bit Desktop Computing
            </h2>
            <p className="text-xs sm:text-sm text-[#333] leading-relaxed">
              Preemptive multitasking, long file names up to 255 characters, Plug and Play hardware detection, and the revolutionary Start Menu.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center">
              <div onClick={() => setActiveItem("C:\\SYSTEM")} className={`p-2 cursor-pointer border ${activeItem === "C:\\SYSTEM" ? "bg-[#000080] text-white" : "hover:bg-blue-50"}`}>
                <Folder className="w-8 h-8 mx-auto text-[#FFCC00]" />
                <span className="text-xs block mt-1">SYSTEM</span>
              </div>
              <div onClick={() => setActiveItem("C:\\SYSTEM32")} className={`p-2 cursor-pointer border ${activeItem === "C:\\SYSTEM32" ? "bg-[#000080] text-white" : "hover:bg-blue-50"}`}>
                <Folder className="w-8 h-8 mx-auto text-[#FFCC00]" />
                <span className="text-xs block mt-1">SYSTEM32</span>
              </div>
              <div onClick={() => setActiveItem("C:\\PROGRAMS")} className={`p-2 cursor-pointer border ${activeItem === "C:\\PROGRAMS" ? "bg-[#000080] text-white" : "hover:bg-blue-50"}`}>
                <Folder className="w-8 h-8 mx-auto text-[#FFCC00]" />
                <span className="text-xs block mt-1">PROGRAMS</span>
              </div>
              <div onClick={() => setActiveItem("C:\\MEDIA")} className={`p-2 cursor-pointer border ${activeItem === "C:\\MEDIA" ? "bg-[#000080] text-white" : "hover:bg-blue-50"}`}>
                <Folder className="w-8 h-8 mx-auto text-[#FFCC00]" />
                <span className="text-xs block mt-1">MEDIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="windows-classic" />
    </div>
  );
};
