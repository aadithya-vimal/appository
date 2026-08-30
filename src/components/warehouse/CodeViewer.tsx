"use client";

import React, { useState } from "react";
import { CodeFile } from "@/types/theme";
import { Copy, Check, FileCode } from "lucide-react";

interface CodeViewerProps {
  files?: CodeFile[];
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ files = [] }) => {
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeFile = files[selectedFileIdx] || files[0];

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!activeFile) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-[#8B949E] font-mono text-xs border border-gray-200 dark:border-[#30363D] rounded-lg bg-white dark:bg-[#161B22]">
        No code files registered for this theme.
      </div>
    );
  }

  const lines = activeFile.code.split("\n");

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#161B22] text-left border border-gray-200 dark:border-[#30363D] rounded-lg overflow-hidden shadow-none font-sans transition-colors duration-200">
      {/* File tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-gray-100 dark:bg-[#0D1117] border-b border-gray-200 dark:border-[#30363D]">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
          {files.map((file, idx) => (
            <button
              key={file.filename}
              onClick={() => setSelectedFileIdx(idx)}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-all flex items-center gap-1.5 whitespace-nowrap ${
                selectedFileIdx === idx
                  ? "bg-blue-500 text-white shadow-sm"
                  : "bg-white dark:bg-[#161B22] text-gray-700 dark:text-[#C9D1D9] hover:text-gray-900 dark:hover:text-[#F0F6FC] border border-gray-200 dark:border-[#30363D]"
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>{file.filename}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-1.5 flex-shrink-0 shadow-sm"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Description bar */}
      <div className="px-4 py-2 bg-white dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D] text-xs text-gray-600 dark:text-[#8B949E] flex items-center justify-between">
        <span className="truncate mr-2 font-medium">{activeFile.description}</span>
        <span className="bg-gray-100 dark:bg-[#21262D] text-gray-600 dark:text-[#8B949E] px-2 py-0.5 rounded text-[11px] font-mono flex-shrink-0">
          {lines.length} lines
        </span>
      </div>

      {/* Code viewport with line numbers */}
      <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed bg-gray-950 text-gray-100">
        <pre className="flex">
          {/* Line Numbers */}
          <div className="select-none text-gray-600 text-right pr-4 border-r border-gray-800 font-mono text-xs">
            {lines.map((_, i) => (
              <div key={i} className="leading-6">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Actual Code */}
          <code className="pl-4 text-gray-200 flex-1 overflow-x-auto leading-6">
            {lines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line || " "}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
