"use client";

import React, { useEffect, useState } from "react";
import { Copy, Check, FileCode } from "lucide-react";

interface CodeViewerProps {
  slug: string;
  componentName: string;
}

interface LoadedFile {
  name: string;
  code: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ slug, componentName }) => {
  const [files, setFiles] = useState<LoadedFile[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setFiles([]);
    setActiveIdx(0);

    (async () => {
      try {
        const manifestRes = await fetch("/theme-code/manifest.json");
        const manifest: Record<string, string[]> = await manifestRes.json();
        const paths = manifest[slug] ?? [`/theme-code/${slug}.tsx`];
        const loaded = await Promise.all(
          paths.map(async (p) => {
            const res = await fetch(p);
            if (!res.ok) throw new Error(p);
            const code = await res.text();
            return { name: p.replace("/theme-code/", ""), code };
          })
        );
        if (!cancelled) {
          setFiles(loaded);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const activeFile = files[activeIdx];

  const handleCopy = () => {
    if (!activeFile) return;
    try {
      navigator.clipboard?.writeText(activeFile.code)?.catch(() => {});
    } catch {
      /* ignore clipboard error */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabLabel = (name: string) => {
    if (name.startsWith("standalone/")) return "Standalone (Runnable)";
    return name.split("/").pop() ?? name;
  };

  if (status === "loading") {
    return (
      <div className="h-full flex items-center justify-center text-xs text-gray-500 dark:text-[#8B949E] font-mono">
        Loading source…
      </div>
    );
  }

  if (status === "error" || !activeFile) {
    return (
      <div className="h-full flex items-center justify-center text-xs text-gray-500 dark:text-[#8B949E] font-mono">
        Source unavailable for {componentName}.
      </div>
    );
  }

  const lines = activeFile.code.split("\n");

  return (
    <div className="h-full flex flex-col border border-gray-200 dark:border-[#30363D] rounded-md overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-gray-50 dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D]">
        <div className="flex items-center gap-1 overflow-x-auto min-w-0">
          {files.length > 1 &&
            files.map((file, idx) => (
              <button
                key={file.name}
                onClick={() => setActiveIdx(idx)}
                className={`px-2 py-1 text-[11px] font-mono rounded whitespace-nowrap transition-colors ${
                  activeIdx === idx
                    ? "bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] border border-gray-200 dark:border-[#30363D]"
                    : "text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
                }`}
              >
                {tabLabel(file.name)}
              </button>
            ))}
          {files.length === 1 && (
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-gray-600 dark:text-[#C9D1D9] min-w-0">
              <FileCode className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{activeFile.name.split("/").pop()}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[11px] text-gray-400 dark:text-gray-500 tabular-nums">{lines.length} lines</span>
          <button
            onClick={handleCopy}
            className="px-2 py-1 text-[11px] font-medium text-gray-600 dark:text-[#C9D1D9] border border-gray-200 dark:border-[#30363D] rounded hover:bg-white dark:hover:bg-[#0D1117] transition-colors flex items-center gap-1"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto font-mono text-xs leading-5 bg-gray-950 text-gray-100">
        <pre className="flex min-w-max">
          <div className="select-none text-right text-gray-600 pr-3 pl-4 border-r border-gray-800 sticky left-0 bg-gray-950">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <code className="pl-3 pr-4 flex-1">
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
