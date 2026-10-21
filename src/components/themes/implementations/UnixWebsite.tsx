"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, BookOpen, Code } from "lucide-react";

export const UnixWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedMan, setSelectedMan] = useState("fork");

  const pages: Record<string, { syn: string; desc: string; ret: string }> = {
    fork: {
      syn: "#include <unistd.h>\npid_t fork(void);",
      desc: "fork() creates a new process by duplicating the calling process. The new process is referred to as the child process. The calling process is referred to as the parent process.",
      ret: "On success, the PID of the child process is returned in the parent, and 0 is returned in the child. On failure, -1 is returned.",
    },
    pipe: {
      syn: "#include <unistd.h>\nint pipe(int pipefd[2]);",
      desc: "pipe() creates a unidirectional data channel that can be used for interprocess communication. The array pipefd is used to return two file descriptors referring to the ends of the pipe.",
      ret: "On success, zero is returned. On error, -1 is returned, errno is set appropriately.",
    },
    execve: {
      syn: "#include <unistd.h>\nint execve(const char *pathname, char *const _Nullable argv[], char *const _Nullable envp[]);",
      desc: "execve() executes the program referred to by pathname. This causes the program that is currently being run by the calling process to be replaced with a new program.",
      ret: "On success, execve() does not return; on error -1 is returned, and errno is set appropriately.",
    },
  };

  const cur = pages[selectedMan];

  return (
    <div className="relative min-h-screen w-full bg-[#181614] text-[#E8E2D8] font-mono selection:bg-[#E8E2D8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#E8E2D8] text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-neutral-300 transition-all shadow-md"
        >
          ← APPOSITORY // UNIX-MAN
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-10">
        {/* Man page header */}
        <header className="border-b border-[#E8E2D8]/30 pb-4 flex justify-between text-xs font-bold text-neutral-400">
          <span>{selectedMan.toUpperCase()}(2)</span>
          <span>System Calls Manual</span>
          <span>{selectedMan.toUpperCase()}(2)</span>
        </header>

        <div className="space-y-6">
          <div className="flex gap-2">
            {["fork", "pipe", "execve"].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMan(m)}
                className={`px-3 py-1 text-xs uppercase font-bold border transition-colors ${
                  selectedMan === m
                    ? "bg-[#E8E2D8] text-black border-[#E8E2D8]"
                    : "text-neutral-400 border-neutral-700 hover:border-neutral-500"
                }`}
              >
                man 2 {m}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">NAME</h2>
            <p className="pl-6 text-sm text-neutral-300">
              {selectedMan} — create / control system primitive channels
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">SYNOPSIS</h2>
            <pre className="pl-6 text-xs text-emerald-300 bg-black/40 p-3 border border-neutral-800 rounded">
              {cur.syn}
            </pre>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">DESCRIPTION</h2>
            <p className="pl-6 text-xs text-neutral-300 leading-relaxed max-w-xl">{cur.desc}</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">RETURN VALUE</h2>
            <p className="pl-6 text-xs text-neutral-300 leading-relaxed max-w-xl">{cur.ret}</p>
          </div>
        </div>

        <footer className="border-t border-[#E8E2D8]/30 pt-4 flex justify-between text-xs text-neutral-500">
          <span>Bell Laboratories</span>
          <span>Seventh Edition UNIX</span>
          <span>1979-05-18</span>
        </footer>
      </div>
    </div>
  );
};
