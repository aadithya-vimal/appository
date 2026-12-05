'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, GraduationCap, MapPin, Calendar, BookOpen, Users, Award, ChevronRight, Search, Compass } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AcademicMajor {
  name: string;
  degree: string;
  department: string;
  acceptanceRate: string;
  enrolledStudents: number;
}

const MAJORS: AcademicMajor[] = [
  { name: 'Computer Science & Artificial Intelligence', degree: 'B.S. / M.Eng', department: 'School of Engineering & Applied Sciences', acceptanceRate: '5.2%', enrolledStudents: 1420 },
  { name: 'Biomedical Engineering & Neural Systems', degree: 'B.S.', department: 'Whiting School of Medicine & Engineering', acceptanceRate: '6.8%', enrolledStudents: 890 },
  { name: 'Global Economics & International Finance', degree: 'B.A. / M.S.', department: 'College of Arts & Sciences', acceptanceRate: '8.4%', enrolledStudents: 1100 },
  { name: 'Architecture & Urban Environmental Design', degree: 'B.Arch', department: 'School of Architecture & Planning', acceptanceRate: '7.1%', enrolledStudents: 620 },
];

export const CollegiateUniversityCampusWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMajors = MAJORS.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-slate-800 font-sans selection:bg-[#990000] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="university" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Ivy Crimson Bar */}
      <div className="bg-[#8b0000] text-white px-6 py-2 text-xs flex items-center justify-between font-medium">
        <div className="flex items-center gap-4">
          <span>Harvard Yard • Cambridge, Massachusetts</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline text-red-200">Admissions Deadline: Fall Regular Decision Jan 1</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="hover:underline cursor-pointer">Student Portal</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Alumni Network</span>
        </div>
      </div>

      {/* Main University Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#8b0000] text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#8b0000] flex items-center justify-center text-white shadow-md shadow-red-900/20 font-serif font-bold text-xl">
                H
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  ST. ALBANS COLLEGIATE UNIVERSITY
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-50 text-[#8b0000] border border-red-200">
                    Est. 1824
                  </span>
                </h1>
                <p className="text-xs text-slate-500">Undergraduate College, Graduate Divisions & World-Renowned Research Institutes</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-[#8b0000] hover:bg-[#700000] text-white text-xs font-bold transition-colors shadow-sm">
              Apply for Admission
            </button>
          </div>
        </div>
      </header>

      {/* Hero Campus Portal */}
      <main className="max-w-7xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#8b0000] via-[#6d0000] to-[#4a0000] text-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white inline-flex items-center gap-1.5">
              <GraduationCap size={13} /> Class of 2030 Prospective Cohort
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              A Legacy of Academic Rigor, Groundbreaking Discovery & Global Leadership
            </h2>
            <p className="text-sm text-red-100 leading-relaxed font-sans">
              Join a vibrant intellectual community of 24,000 scholars, 48 Nobel Laureates, and 12 residential collegiate houses dedicated to truth and public service.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <button className="px-4 py-2 rounded-lg bg-white text-[#8b0000] font-bold shadow-md hover:bg-red-50 transition-colors">
                Explore Undergraduate Majors
              </button>
              <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/30 transition-colors">
                Take a Virtual Campus Quad Tour
              </button>
            </div>
          </div>
        </section>

        {/* Major Search & Academic Departments */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900">Undergraduate Degree Programs & Concentrations</h3>
              <p className="text-xs text-slate-500">Explore over 75 majors across four undergraduate collegiate divisions</p>
            </div>

            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search major or field..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg pl-8 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#8b0000]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMajors.map((m) => (
              <div
                key={m.name}
                className="bg-white rounded-xl border border-slate-200 hover:border-[#8b0000]/60 p-5 space-y-3 transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#8b0000] bg-red-50 px-2 py-0.5 rounded border border-red-100">
                    {m.degree}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Acceptance: {m.acceptanceRate}</span>
                </div>

                <h4 className="text-base font-serif font-bold text-slate-900">{m.name}</h4>
                <div className="text-xs text-slate-600">{m.department}</div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Enrolled Cohort: <strong className="text-slate-800">{m.enrolledStudents}</strong></span>
                  <span className="text-[#8b0000] font-semibold hover:underline cursor-pointer flex items-center gap-1">
                    Syllabus & Faculty <ChevronRight size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="university" />
    </div>
  );
};

export default CollegiateUniversityCampusWebsite;
