'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, PlayCircle, CheckCircle2, Clock, BookOpen, Users, Star, Download, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CourseModule {
  id: number;
  title: string;
  duration: string;
  isCompleted: boolean;
  summary: string;
}

const MODULES: CourseModule[] = [
  { id: 1, title: 'Introduction to Distributed Event Sourcing & CQRS', duration: '24:10', isCompleted: true, summary: 'Fundamental architecture of write models vs read projections and immutable log persistence.' },
  { id: 2, title: 'Designing High-Throughput Event Streams with Apache Kafka', duration: '38:45', isCompleted: true, summary: 'Partition key strategies, consumer group rebalancing, and exactly-once processing guarantees.' },
  { id: 3, title: 'Real-Time Materialized Views with Apache Flink & Redis', duration: '42:15', isCompleted: false, summary: 'Stream joins, sliding window aggregations, and sub-millisecond query layer synchronization.' },
  { id: 4, title: 'Production Fault Tolerance & Chaos Engineering in Kubernetes', duration: '31:20', isCompleted: false, summary: 'Automating network partition drills, leader election failures, and disaster recovery runbooks.' },
];

export const MasterClassOnlineCourseWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedModule, setSelectedModule] = useState<CourseModule>(MODULES[2]);

  return (
    <div className="relative min-h-screen bg-[#0a0a0d] text-slate-100 font-sans selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="online-course" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#121217]/95 backdrop-blur border-b border-slate-800 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-950/40">
                <PlayCircle size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  DISTRIBUTED SYSTEMS MASTERCLASS
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    Cohort 14
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Taught by Dr. Martin Kleppmann • 12 Interactive Modules</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-amber-400 flex items-center gap-1">
              <Star size={13} className="fill-amber-400" /> 4.96 (1,420 Reviews)
            </span>
          </div>
        </div>
      </header>

      {/* Main Course Player & Syllabus */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Video Viewport & Lesson Notes */}
          <div className="lg:col-span-8 space-y-6">
            <div className="relative aspect-video bg-[#050507] border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.1)_0%,_transparent_70%)] pointer-events-none" />
              <div className="text-center space-y-3 z-10">
                <button className="w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-xl transition-transform hover:scale-105">
                  <PlayCircle size={32} className="ml-0.5" />
                </button>
                <div className="text-xs font-mono text-slate-400">Click to Play Lesson {selectedModule.id}</div>
                <div className="text-base font-bold text-white">{selectedModule.title}</div>
              </div>

              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-slate-400 bg-slate-900/80 px-4 py-2 rounded-xl backdrop-blur border border-slate-800">
                <span>00:00 / {selectedModule.duration}</span>
                <span className="text-amber-400">1080p 60fps HQ Audio</span>
              </div>
            </div>

            {/* Lesson Details */}
            <div className="bg-[#121217] border border-slate-800 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Module {selectedModule.id}: {selectedModule.title}</h3>
                <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors">
                  <Download size={13} /> Download Lesson Code & Slides
                </button>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{selectedModule.summary}</p>
            </div>
          </div>

          {/* Right Syllabus Curriculum Sidebar */}
          <div className="lg:col-span-4 bg-[#121217] border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white">Course Curriculum (4/12)</h4>
              <span className="text-xs font-mono text-amber-400 font-bold">50% Complete</span>
            </div>

            <div className="space-y-2.5">
              {MODULES.map((mod) => (
                <div
                  key={mod.id}
                  onClick={() => setSelectedModule(mod)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                    selectedModule.id === mod.id
                      ? 'bg-amber-950/40 border-amber-500 text-white shadow-md'
                      : 'bg-[#0a0a0d] border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-2">
                      {mod.isCompleted ? (
                        <CheckCircle2 size={14} className="text-emerald-400" />
                      ) : (
                        <PlayCircle size={14} className="text-amber-400" />
                      )}
                      Module {mod.id}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">{mod.duration}</span>
                  </div>
                  <div className="text-xs font-medium text-slate-300 mt-1.5 leading-snug">{mod.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="online-course" />
    </div>
  );
};

export default MasterClassOnlineCourseWebsite;
