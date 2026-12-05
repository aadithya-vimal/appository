'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, HeartPulse, Activity, AlertCircle, ShieldAlert, CheckCircle2, Bed } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TriageBed {
  bedNumber: string;
  acuityLevel: 'Level 1: Resuscitation' | 'Level 2: Emergent' | 'Level 3: Urgent';
  patientVitals: { hr: string; bp: string; spo2: string; gcs: string };
  chiefComplaint: string;
  attendingPhysician: string;
}

const BEDS: TriageBed[] = [
  { bedNumber: 'TRAUMA-BAY-01', acuityLevel: 'Level 1: Resuscitation', patientVitals: { hr: '138 bpm', bp: '82/48', spo2: '91%', gcs: 'E2V2M4 (8)' }, chiefComplaint: 'Major Motor Vehicle Collision / Hemorrhagic Shock', attendingPhysician: 'Dr. Sarah Vance, Trauma Fellow' },
  { bedNumber: 'CRITICAL-CARE-04', acuityLevel: 'Level 2: Emergent', patientVitals: { hr: '94 bpm', bp: '142/92', spo2: '98%', gcs: '15' }, chiefComplaint: 'Acute ST-Elevation Myocardial Infarction (STEMI)', attendingPhysician: 'Dr. Marcus Webb, Cardiology' },
  { bedNumber: 'ACUTE-BED-12', acuityLevel: 'Level 3: Urgent', patientVitals: { hr: '82 bpm', bp: '128/78', spo2: '99%', gcs: '15' }, chiefComplaint: 'Right Lower Quadrant Abdominal Pain (Suspected Appendicitis)', attendingPhysician: 'Dr. Elena Choi, General Surgery' },
];

export const HospitalEmergencyTriageSystemWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#070B10] text-slate-200 font-mono selection:bg-rose-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="medical" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C1118] border-b border-rose-900/40 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-400 font-bold border border-rose-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🏥</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  ST. JUDE LEVEL-1 TRAUMA CENTER TRIAGE
                </h1>
                <p className="text-[10px] text-slate-500">Real-Time Bedside Monitor Telemetry & Resuscitation Board</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-rose-400 bg-rose-950/60 px-2.5 py-1 rounded border border-rose-500/30 font-bold flex items-center gap-1">
              <HeartPulse size={13} className="animate-pulse" /> Emergency Dept: Diversion Closed
            </span>
          </div>
        </div>
      </header>

      {/* Main Triage Board */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <section className="bg-[#0B1019] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bed size={16} className="text-rose-400" /> Active Emergency Resuscitation & Acute Bays ({BEDS.length})
            </h3>
            <span className="text-slate-500">Live bedside ECG / arterial line telemetry</span>
          </div>

          <div className="space-y-3">
            {BEDS.map(b => (
              <div
                key={b.bedNumber}
                className="bg-[#0F1522] p-5 rounded-lg border border-slate-800 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-white">{b.bedNumber}</span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                        b.acuityLevel.includes('Level 1')
                          ? 'bg-rose-950 text-rose-300 border border-rose-500/40 animate-pulse'
                          : b.acuityLevel.includes('Level 2')
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                          : 'bg-emerald-950 text-emerald-300'
                      }`}
                    >
                      {b.acuityLevel}
                    </span>
                  </div>
                  <span className="text-slate-400">{b.attendingPhysician}</span>
                </div>

                <p className="text-xs text-slate-300 font-sans">
                  Chief Complaint: <strong className="text-white">{b.chiefComplaint}</strong>
                </p>

                {/* Vitals Telemetry Row */}
                <div className={`grid gap-2 pt-2 border-t border-slate-800/80 text-[11px] ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
                  <div className="bg-[#0A0D15] p-2 rounded border border-slate-800 text-center">
                    <span className="text-slate-500 text-[9px] block">HEART RATE</span>
                    <span className="font-bold text-rose-400">{b.patientVitals.hr}</span>
                  </div>
                  <div className="bg-[#0A0D15] p-2 rounded border border-slate-800 text-center">
                    <span className="text-slate-500 text-[9px] block">BLOOD PRESSURE</span>
                    <span className="font-bold text-white">{b.patientVitals.bp}</span>
                  </div>
                  <div className="bg-[#0A0D15] p-2 rounded border border-slate-800 text-center">
                    <span className="text-slate-500 text-[9px] block">SpO2 OXYGEN</span>
                    <span className="font-bold text-cyan-400">{b.patientVitals.spo2}</span>
                  </div>
                  <div className="bg-[#0A0D15] p-2 rounded border border-slate-800 text-center">
                    <span className="text-slate-500 text-[9px] block">GLASGOW COMA (GCS)</span>
                    <span className="font-bold text-emerald-400">{b.patientVitals.gcs}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="medical" footerNote={"St. Jude Hospital System • Trauma Triage Protocol (ESI-5 System) • Theme: Medical"} />
    </div>
  );
};
