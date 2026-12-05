'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Search, HelpCircle, ThumbsUp, ThumbsDown, ChevronRight, FileText, Folder, CheckCircle } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface KnowledgeArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  upvotes: number;
  lastUpdated: string;
  excerpt: string;
}

const ARTICLES: KnowledgeArticle[] = [
  { id: 'KB-1042', category: 'DevOps & Infrastructure', title: 'Kubernetes Pod Ingress 502 Bad Gateway Troubleshooting Guide', readTime: '4 min read', upvotes: 342, lastUpdated: '2 days ago', excerpt: 'Step-by-step diagnostic workflow for Envoy proxy timeout, AWS ALB health checks, and service mesh sidecar latency.' },
  { id: 'KB-1043', category: 'Security & Access Control', title: 'Configuring Okta SAML 2.0 Single Sign-On with SCIM Directory Sync', readTime: '6 min read', upvotes: 512, lastUpdated: 'Last week', excerpt: 'Comprehensive walkthrough for provisioning IdP enterprise users, role mapping, and automated RBAC deprovisioning.' },
  { id: 'KB-1044', category: 'Billing & Subscriptions', title: 'Multi-Tenant Usage-Based Metering & Stripe Invoicing Webhooks', readTime: '3 min read', upvotes: 189, lastUpdated: '3 days ago', excerpt: 'How to handle idempotency keys in payment webhooks and aggregate API consumption metrics without duplicate ledger charges.' },
];

export const EnterpriseKnowledgeBaseHubWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [helpfulCount, setHelpfulCount] = useState<Record<string, boolean>>({});

  const filteredArticles = ARTICLES.filter((a) => {
    if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
    if (searchTerm && !a.title.toLowerCase().includes(searchTerm.toLowerCase()) && !a.excerpt.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-indigo-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="knowledge-base" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-white border-b border-slate-200 shadow-sm px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-indigo-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                <BookOpen size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  INTERNAL KNOWLEDGE BASE & OPERATIONS WIKI
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    v4.8 Verified
                  </span>
                </h1>
                <p className="text-xs text-slate-500">Curated Runbooks, Standard Operating Procedures & Engineering Handbooks</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors">
              Submit New Article
            </button>
          </div>
        </div>
      </header>

      {/* Hero Search Section */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-8 md:p-10 shadow-lg text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            How can we help you today?
          </h2>
          <p className="text-sm text-indigo-200 max-w-xl mx-auto">
            Search our verified database of 2,400+ engineering SOPs, troubleshooting runbooks, and cloud architecture guidelines.
          </p>

          <div className="max-w-2xl mx-auto relative text-slate-800 pt-2">
            <Search size={18} className="absolute left-4 top-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search error codes, topics, keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white rounded-xl pl-11 pr-4 py-3 text-sm shadow-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </section>

        {/* Category Filters & Articles */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-semibold">
            {['All', 'DevOps & Infrastructure', 'Security & Access Control', 'Billing & Subscriptions'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-indigo-300 p-6 space-y-3 transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {article.id} • {article.category}
                  </span>
                  <span className="text-xs text-slate-400">{article.readTime} • Updated {article.lastUpdated}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{article.excerpt}</p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span>Was this article helpful?</span>
                    <button
                      onClick={() => setHelpfulCount({ ...helpfulCount, [article.id]: true })}
                      className={`p-1 rounded hover:bg-slate-100 flex items-center gap-1 text-[11px] ${
                        helpfulCount[article.id] ? 'text-emerald-600 font-bold' : ''
                      }`}
                    >
                      <ThumbsUp size={13} /> {helpfulCount[article.id] ? article.upvotes + 1 : article.upvotes}
                    </button>
                  </div>
                  <span className="text-indigo-600 font-bold hover:underline cursor-pointer flex items-center gap-1">
                    Read Full SOP <ChevronRight size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="knowledge-base" />
    </div>
  );
};

export default EnterpriseKnowledgeBaseHubWebsite;
