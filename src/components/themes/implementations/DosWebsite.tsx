"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Folder, FileText } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DosWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  const files = [
    { name: "COMMAND .COM", size: "54,619", date: "05-31-94" },
    { name: "CONFIG  .SYS", size: "248", date: "08-14-94" },
    { name: "AUTOEXEC.BAT", size: "382", date: "08-14-94" },
    { name: "HIMEM   .SYS", size: "29,136", date: "05-31-94" },
    { name: "DOOM    .EXE", size: "704,180", date: "12-10-93" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0000AA] text-[#FFFFFF] font-mono selection:bg-[#00AAAA] selection:text-black overflow-x-clip text-left text-xs leading-none">
      <ThemeNavbar slug="dos" isStandalone={isStandalone} />
      <div id="hero" className="p-2 sm:p-6">

      <div className="max-w-4xl mx-auto space-y-4">
        {/* DOS Header */}
        <div className="text-white space-y-1">
          <div>Starting MS-DOS 6.22...</div>
          <div>HIMEM: DOS XMS Driver, Version 3.09 - 07/24/93</div>
          <div className="text-[#FFFF55]">640K Conventional Memory · 15,360K Extended Memory Available</div>
        </div>

        {/* Norton Commander Style Two-Panel Window */}
        <div className="border-2 border-white bg-[#0000AA] p-4 shadow-[4px_4px_0px_#000000] space-y-3">
          {/* Panel Title Bar */}
          <div className="bg-[#00AAAA] text-black px-4 py-1 flex justify-between font-bold">
            <span>C:\DOS\*.*</span>
            <span>Name &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Size &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Date</span>
          </div>

          {/* Directory Listing */}
          <div className="space-y-1 py-2 font-mono">
            <div className="text-[#00AAAA] font-bold">.. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;UP--DIR&gt; 05-31-94</div>
            {files.map((f, i) => (
              <div key={i} className="flex justify-between hover:bg-[#00AAAA] hover:text-black px-1 cursor-pointer">
                <span className="font-bold">{f.name}</span>
                <span>{f.size}</span>
                <span>{f.date}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white pt-2 text-[#FFFF55]">
            5 file(s) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;788,565 bytes &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;24,180,480 bytes free
          </div>
        </div>

        {/* Command Line Prompt */}
        <div className="space-y-1 text-white pt-2">
          <div className="flex items-center gap-1 font-bold">
            <span className="text-[#FFFF55]">C:\&gt;</span>
            <span>DOOM.EXE -nosound -ram 8</span>
            <span className="w-2 h-3.5 bg-white inline-block animate-pulse ml-1" />
          </div>
        </div>

        {/* Function Keys Ribbon */}
        <div className="bg-black text-[#00AAAA] p-1 flex flex-wrap justify-between text-[11px] font-bold border-t border-white">
          <span><span className="text-white">1</span>Help</span>
          <span><span className="text-white">2</span>User</span>
          <span><span className="text-white">3</span>View</span>
          <span><span className="text-white">4</span>Edit</span>
          <span><span className="text-white">5</span>Copy</span>
          <span><span className="text-white">6</span>RenMov</span>
          <span><span className="text-white">7</span>Mkdir</span>
          <span><span className="text-white">8</span>Delete</span>
          <span><span className="text-white">9</span>PullDn</span>
          <span><span className="text-white">10</span>Quit</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="dos" />
    </div>
  );
};
