"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Folder, 
  FileText, 
  Image as ImageIcon, 
  FileCode, 
  Download, 
  Trash2, 
  Upload, 
  Search, 
  HardDrive, 
  ChevronRight,
  MoreVertical,
  Share2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FileManagerProps {
  isStandalone?: boolean;
}

export const CloudStorageDriveFileManagerWebsite: React.FC<FileManagerProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeFolder, setActiveFolder] = useState("Root");
  const [selectedFile, setSelectedFile] = useState(0);

  const files = [
    { name: "Brand_Design_Tokens_v4.json", type: "code", size: "142 KB", updated: "2 hours ago", shared: "Team Core" },
    { name: "Keynote_Presentation_Davos.pdf", type: "pdf", size: "18.4 MB", updated: "Yesterday", shared: "Executive Board" },
    { name: "Hero_Product_Visual_8K.png", type: "image", size: "44.2 MB", updated: "3 days ago", shared: "Public Marketing" },
    { name: "Financial_Audit_Model_2026.xlsx", type: "doc", size: "2.8 MB", updated: "Last week", shared: "Private Finance" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0e1117] text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="file-manager" isStandalone={isStandalone} />
      <div id="hero">
      {/* File Manager Masthead */}
      <header className="border-b border-slate-800 bg-[#161b22] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            <HardDrive className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide uppercase text-white">
              STRATA DRIVE // FILE MANAGER
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">1.4 TB / 2.0 TB STORAGE ALLOCATED</p>
          </div>
        </div>

        <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-lg transition-all flex items-center space-x-1.5">
          <Upload className="w-3.5 h-3.5" />
          <span>UPLOAD FILES</span>
        </button>
      </header>

      {/* Main File Explorer Stage */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Breadcrumb Path Navigator */}
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
          <span className="text-blue-400 font-bold hover:underline cursor-pointer">Storage</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white font-semibold">Workspace Projects</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-300">Q3 Assets</span>
        </div>

        {/* Folders Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
          {["📁 Design Systems", "📁 Executive Memos", "📁 3D Shader Stems", "📁 Legal Contracts"].map((f, i) => (
            <div key={i} className="p-3.5 bg-[#161b22] border border-slate-800 rounded-xl hover:border-blue-500 cursor-pointer transition-all flex items-center space-x-2">
              <span className="text-white font-bold">{f}</span>
            </div>
          ))}
        </div>

        {/* Files Grid & Details Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Files List */}
          <div className="lg:col-span-8 border border-slate-800 bg-[#161b22] rounded-xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
              <span>FILES IN DIRECTORY ({files.length})</span>
              <span>SORT: RECENT</span>
            </div>

            <div className="divide-y divide-slate-800/60 font-mono text-xs">
              {files.map((file, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedFile(idx)}
                  className={`p-4 flex justify-between items-center cursor-pointer transition-colors ${
                    selectedFile === idx ? "bg-slate-800/80 border-l-4 border-blue-500" : "hover:bg-slate-800/30"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {file.type === "code" && <FileCode className="w-5 h-5 text-emerald-400" />}
                    {file.type === "pdf" && <FileText className="w-5 h-5 text-rose-400" />}
                    {file.type === "image" && <ImageIcon className="w-5 h-5 text-purple-400" />}
                    {file.type === "doc" && <FileText className="w-5 h-5 text-cyan-400" />}
                    <div>
                      <div className="font-bold text-white">{file.name}</div>
                      <div className="text-[10px] text-slate-400">{file.size} • Updated {file.updated}</div>
                    </div>
                  </div>

                  <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-slate-400">
                    {file.shared}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected File Inspector */}
          <div className="lg:col-span-4 border border-slate-800 bg-[#161b22] rounded-xl p-5 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold uppercase text-slate-400 border-b border-slate-800 pb-2">
                File Inspector
              </h3>
              <div>
                <span className="text-slate-500 text-[10px] block">NAME</span>
                <span className="text-white font-bold break-all">{files[selectedFile].name}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">FILE SIZE</span>
                <span className="text-cyan-400 font-bold">{files[selectedFile].size}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">PERMISSIONS</span>
                <span className="text-emerald-400 font-bold">{files[selectedFile].shared}</span>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-lg flex items-center justify-center space-x-2 transition-all">
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD FILE</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="file-manager" footerNote={"© 2026 STRATA CLOUD STORAGE // END-TO-END ZERO-KNOWLEDGE ENCRYPTION"} />
    </div>
  );
};
