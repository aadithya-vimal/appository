'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Building2, Activity, HeartPulse, Clock, Phone, MapPin, UserPlus, Calendar, ShieldCheck, Stethoscope } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CampusWard {
  campusName: string;
  location: string;
  erWaitTimeMins: number;
  icuOccupancy: string;
  operatingRoomsActive: number;
  traumaLevel: string;
  status: 'Normal Operations' | 'High Census' | 'Critical Capacity';
}

const HOSPITAL_CAMPUSES: CampusWard[] = [
  { campusName: 'St. Jude Academic Medical Pavilion', location: 'Metropolitan Core (Main Tower)', erWaitTimeMins: 14, icuOccupancy: '86% (42/48 Beds)', operatingRoomsActive: 18, traumaLevel: 'Level I Adult & Pediatric', status: 'Normal Operations' },
  { campusName: 'Westchester Children & Women’s Hospital', location: 'West Medical District', erWaitTimeMins: 8, icuOccupancy: '74% (20/27 Beds)', operatingRoomsActive: 10, traumaLevel: 'Level I Pediatric', status: 'Normal Operations' },
  { campusName: 'Northshore Cardiovascular & Stroke Center', location: 'North Health Campus', erWaitTimeMins: 22, icuOccupancy: '94% (32/34 Beds)', operatingRoomsActive: 8, traumaLevel: 'Level II Trauma / Comprehensive Stroke', status: 'High Census' },
];

export const MultiCampusHospitalNetworkWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeCampus, setActiveCampus] = useState<CampusWard>(HOSPITAL_CAMPUSES[0]);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="hospital" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <div className="bg-blue-900 text-white px-6 py-2 text-xs flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 font-semibold text-blue-200">
            <Phone size={13} /> 24/7 Nurse Triage: 1-800-555-HEAL
          </span>
          <span className="hidden md:inline text-blue-300">|</span>
          <span className="hidden md:inline text-blue-200">Emergency Services: Dial 911 immediately</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Patient Portal Login</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Pay Bill Online</span>
        </div>
      </div>

      {/* Navigation Header */}
      <header className=" bg-white border-b border-slate-200 shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-blue-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <HeartPulse size={22} />
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  PRESBYTERIAN HEALTHCARE NETWORK
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                    Magnet Recognized
                  </span>
                </h1>
                <p className="text-xs text-slate-500">Academic Medical Centers, Specialty Clinics & Regional Emergency Network</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm">
              <Calendar size={14} /> Book Appointment
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Quick ER Wait Times Hero */}
        <section className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/40 text-blue-100 inline-flex items-center gap-1.5">
              <Activity size={13} /> Real-Time Emergency Census
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight">
              World-Class Clinical Care, When Every Second Counts
            </h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Our integrated hospital network connects over 1,800 board-certified physicians, Level I trauma teams, and advanced surgical robotics suites across the region.
            </p>
          </div>
        </section>

        {/* Live Campus Telemetry Grid */}
        <section className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Building2 size={18} className="text-blue-600" /> Regional Medical Campuses & Real-Time Capacity
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOSPITAL_CAMPUSES.map((campus) => (
              <div
                key={campus.campusName}
                onClick={() => setActiveCampus(campus)}
                className={`bg-white rounded-xl border p-6 space-y-4 cursor-pointer transition-all shadow-sm ${
                  activeCampus.campusName === campus.campusName
                    ? 'border-blue-600 ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-blue-700 uppercase">{campus.traumaLevel}</span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      campus.status === 'Normal Operations'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {campus.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">{campus.campusName}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin size={13} /> {campus.location}
                  </p>
                </div>

                <div className={`grid gap-3 pt-3 border-t border-slate-100 text-xs ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                  <div className="bg-slate-50 p-2.5 rounded-lg">
                    <div className="text-slate-500 text-[11px] flex items-center gap-1">
                      <Clock size={12} /> ER Wait Time
                    </div>
                    <div className="text-lg font-bold text-blue-700 mt-0.5">{campus.erWaitTimeMins} mins</div>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg">
                    <div className="text-slate-500 text-[11px]">ICU Occupancy</div>
                    <div className="text-sm font-bold text-slate-800 mt-1">{campus.icuOccupancy}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Clinical Services Matrix */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Stethoscope size={18} className="text-blue-600" /> Centers of Clinical Excellence
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {[
              { dept: 'Cardiovascular Surgery', chief: 'Dr. Arthur Vance, MD', satisfaction: '99.2%' },
              { dept: 'Comprehensive Oncology', chief: 'Dr. Elena Rostova, MD', satisfaction: '98.7%' },
              { dept: 'Neurology & Stroke', chief: 'Dr. Marcus Vance, MD', satisfaction: '99.4%' },
              { dept: 'Orthopedic & Joint', chief: 'Dr. Sarah Higgins, MD', satisfaction: '97.9%' },
            ].map((d) => (
              <div key={d.dept} className="p-4 rounded-lg bg-slate-50 border border-slate-100 space-y-1.5">
                <div className="font-bold text-slate-900 text-sm">{d.dept}</div>
                <div className="text-slate-500 text-[11px]">Chief: {d.chief}</div>
                <div className="text-blue-700 font-semibold text-[11px]">Patient Score: {d.satisfaction}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="hospital" />
    </div>
  );
};

export default MultiCampusHospitalNetworkWebsite;
