'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Code2, Terminal, Key, BookOpen, Check, Copy, ExternalLink, Zap } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  desc: string;
  rateLimit: string;
}

const ENDPOINTS: EndpointSpec[] = [
  { method: 'GET', path: '/v2/clusters/telemetry', desc: 'Stream real-time health metrics for Kubernetes worker nodes', rateLimit: '10,000 req/min' },
  { method: 'POST', path: '/v2/pipelines/trigger', desc: 'Dispatch asynchronous workflow runner with parameter payload', rateLimit: '1,000 req/min' },
  { method: 'DELETE', path: '/v2/tokens/:tokenId', desc: 'Revoke scoped developer API token immediately across all gateways', rateLimit: '500 req/min' },
];

export const ApiGatewayDeveloperPortalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [copiedCurl, setCopiedCurl] = useState(false);

  const copyCurlCmd = () => {
    navigator.clipboard?.writeText('curl -X GET "https://api.cloudmesh.dev/v2/clusters/telemetry" -H "Authorization: Bearer sk_live_8912"');
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0D14] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="developer-saas" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0E121C] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🛠️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  CLOUDMESH DEVELOPER PLATFORM
                </h1>
                <p className="text-[10px] text-slate-500">Universal API Gateway, SDK Documentation & Token Authentication</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/30 font-bold">
              API Version: v2.4.0 Live
            </span>
          </div>
        </div>
      </header>

      {/* Main Developer Docs Portal */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Quickstart Box */}
        <section className="bg-[#0E131F] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-cyan-400 font-bold text-xs uppercase flex items-center gap-1.5">
              <Zap size={14} /> Quickstart cURL Invocation
            </span>
            <button
              onClick={copyCurlCmd}
              className="flex items-center gap-1 text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700"
            >
              {copiedCurl ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copiedCurl ? 'Copied to clipboard' : 'Copy cURL'}</span>
            </button>
          </div>

          <pre className="bg-[#080B10] p-4 rounded-lg border border-slate-800 text-slate-300 overflow-x-auto text-[11px]">
            <code>{`curl -X GET "https://api.cloudmesh.dev/v2/clusters/telemetry" \\
  -H "Authorization: Bearer sk_live_8912" \\
  -H "Content-Type: application/json"`}</code>
          </pre>
        </section>

        {/* REST API Endpoints Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Code2 size={16} className="text-cyan-400" /> REST API Endpoints Specification
            </h3>
            <span className="text-slate-500">OpenAPI 3.1 Spec Export Available</span>
          </div>

          <div className="space-y-3">
            {ENDPOINTS.map(ep => (
              <div
                key={ep.path}
                className="bg-[#0E131F] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                      ep.method === 'GET'
                        ? 'bg-blue-950 text-blue-400 border border-blue-500/30'
                        : ep.method === 'POST'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-950 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    {ep.method}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-sm">{ep.path}</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">{ep.desc}</p>
                  </div>
                </div>

                <div className="text-right text-slate-500 text-[11px]">
                  <span>Rate Limit: <strong className="text-slate-300">{ep.rateLimit}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="developer-saas" footerNote={"CloudMesh Developer Platform & API Gateway • Theme: Developer SaaS"} />
    </div>
  );
};
