'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Code2, Terminal, Copy, Check, ChevronRight, Layers, ShieldCheck, Play } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ApiEndpoint {
  method: 'GET' | 'POST' | 'DELETE' | 'PUT';
  path: string;
  summary: string;
  authRequired: boolean;
  requestSnippet: string;
  responseJson: string;
}

const ENDPOINTS: ApiEndpoint[] = [
  {
    method: 'GET',
    path: '/v1/neural/embeddings',
    summary: 'Generate high-dimensional vector embeddings for given text payload',
    authRequired: true,
    requestSnippet: `curl -X GET "https://api.vectra.ai/v1/neural/embeddings?model=text-embedding-3-large" \\
  -H "Authorization: Bearer sec_live_9941a80" \\
  -H "Content-Type: application/json"`,
    responseJson: `{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "index": 0,
      "embedding": [0.002306, -0.00932, 0.01579, ...],
      "dimensions": 3072
    }
  ],
  "usage": { "prompt_tokens": 18, "total_tokens": 18 }
}`,
  },
  {
    method: 'POST',
    path: '/v1/inference/completions',
    summary: 'Streaming low-latency token generation with speculative decoding',
    authRequired: true,
    requestSnippet: `curl -X POST "https://api.vectra.ai/v1/inference/completions" \\
  -H "Authorization: Bearer sec_live_9941a80" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "hyperion-70b-instruct",
    "prompt": "Synthesize key trends in quantum computing.",
    "temperature": 0.2,
    "max_tokens": 512
  }'`,
    responseJson: `{
  "id": "cmpl-92014-az",
  "object": "text_completion",
  "created": 1725440000,
  "model": "hyperion-70b-instruct",
  "choices": [
    {
      "text": "Recent breakthroughs in topological qubits and neutral-atom...",
      "index": 0,
      "finish_reason": "stop"
    }
  ]
}`,
  },
];

export const DeveloperApiDocPortalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpoint>(ENDPOINTS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedEndpoint.requestSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0d1117] text-slate-200 font-sans selection:bg-blue-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="documentation" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Bar */}
      <header className=" bg-[#161b22] border-b border-slate-800 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold border border-slate-700 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
                <Code2 size={16} />
              </div>
              <div>
                <h1 className="text-sm font-bold text-white tracking-tight">
                  VECTRA AI DEVELOPER PLATFORM & API REFERENCE
                </h1>
                <p className="text-[10px] text-slate-400">OpenAPI 3.1 Specification • SDKs for Python, Node.js & Go</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800">
              API Status: 99.998% Uptime
            </span>
          </div>
        </div>
      </header>

      {/* Main Split-Pane Documentation Layout */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider text-slate-400">
              Endpoints
            </div>
            <div className="space-y-1.5 font-mono">
              {ENDPOINTS.map((ep) => (
                <button
                  key={ep.path}
                  onClick={() => setSelectedEndpoint(ep)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-center justify-between ${
                    selectedEndpoint.path === ep.path
                      ? 'bg-slate-800 border-blue-500 text-white'
                      : 'bg-[#161b22] border-slate-800/80 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        ep.method === 'GET' ? 'bg-blue-950 text-blue-400 border border-blue-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="truncate text-xs">{ep.path}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Center Endpoint Documentation */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-400 font-mono font-bold border border-blue-800">
                  {selectedEndpoint.method}
                </span>
                <span className="font-mono text-sm font-bold text-white">{selectedEndpoint.path}</span>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">{selectedEndpoint.summary}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">Authentication</h4>
              <p className="text-slate-400 text-xs">
                Requires standard HTTP Bearer token in the <code>Authorization</code> request header.
              </p>
            </div>
          </div>

          {/* Right Code Playground */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#161b22] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#1f242c] border-b border-slate-800 text-[11px] font-mono">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Terminal size={12} /> cURL Request Example
                </span>
                <button
                  onClick={handleCopy}
                  className="hover:text-white text-slate-400 flex items-center gap-1 transition-colors"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <pre className="p-4 text-[11px] font-mono text-blue-200 overflow-x-auto bg-[#0a0d12]">
                {selectedEndpoint.requestSnippet}
              </pre>
            </div>

            <div className="bg-[#161b22] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              <div className="px-4 py-2 bg-[#1f242c] border-b border-slate-800 text-[11px] font-mono text-slate-400">
                Response Payload (200 OK)
              </div>
              <pre className="p-4 text-[11px] font-mono text-emerald-300 overflow-x-auto bg-[#0a0d12]">
                {selectedEndpoint.responseJson}
              </pre>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="documentation" />
    </div>
  );
};

export default DeveloperApiDocPortalWebsite;
