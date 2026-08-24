import React from 'react';
import { Scheme } from '../types';
import { CheckCircle2, Clock, ArrowRight, Sparkles, Building, Landmark, Award, Download, Printer } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface RoadmapTimelineProps {
  scheme: Scheme;
  readinessPercent: number;
}

export const RoadmapTimeline: React.FC<RoadmapTimelineProps> = ({ scheme, readinessPercent }) => {
  const steps = [
    { title: 'Profile', status: 'completed', desc: 'Entrepreneur & business details configured' },
    { title: 'Eligibility', status: 'completed', desc: '94% criteria & rule conditions verified' },
    { title: 'Documents', status: readinessPercent >= 100 ? 'completed' : 'action_needed', desc: readinessPercent >= 100 ? 'All 4 certificates uploaded & verified' : '1 document pending resolution' },
    { title: 'Application', status: 'current', desc: 'Online submission on MoFPI / PMFME portal' },
    { title: 'Verification', status: 'upcoming', desc: 'District Resource Person (DRP) scrutiny' },
    { title: 'Approval', status: 'upcoming', desc: 'Bank sanction & 35% subsidy credit' },
  ];

  const handlePrintRoadmap = () => {
    audioEngine.playClick();
    window.print();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Execution Roadmap
            </span>
            <span className="text-xs text-slate-500 font-medium">SchemeMatch AI Guided Path</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mt-1">Application & Sanction Timeline</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintRoadmap}
            className="px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export Action Plan</span>
          </button>
        </div>
      </div>

      {/* High Level Progress Steps (Scene 7 Timeline: Profile ✓, Eligibility ✓, Documents ✓, Application → Current Step, Verification, Approval) */}
      <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200/70">
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {steps.map((s, idx) => {
            const isCompleted = s.status === 'completed';
            const isCurrent = s.status === 'current';
            const isAction = s.status === 'action_needed';
            return (
              <div
                key={s.title}
                className={`p-2.5 rounded-xl text-center border transition-all ${
                  isCompleted
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900'
                    : isCurrent
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : isAction
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  <span className="text-[11px] font-bold">
                    {s.title} {isCompleted ? '✓' : isCurrent ? '→' : isAction ? '⚠' : ''}
                  </span>
                </div>
                <p
                  className={`text-[10px] leading-tight line-clamp-2 ${
                    isCurrent ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {isCurrent ? 'Current Step' : s.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Next Step Banner */}
        <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">Next Step:</span>
            <span className="text-emerald-700 font-semibold">
              {readinessPercent < 100 ? 'Upload required document (FSSAI Certificate)' : 'Submit Application on PMFME Portal'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Application readiness:</span>
            <span className="font-black text-emerald-600 font-mono">{readinessPercent}%</span>
          </div>
        </div>
      </div>

      {/* Detailed Step-by-Step Milestones */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Step-by-Step Portal Navigation
        </h4>
        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {scheme.applicationRoadmap.map((item, idx) => (
            <div key={item.stepNumber} className="relative group">
              {/* Step indicator dot */}
              <div
                className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                  idx === 0
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : idx === 1 && readinessPercent < 100
                    ? 'bg-amber-500 border-amber-500 text-white animate-pulse'
                    : 'bg-white border-slate-300 text-slate-600'
                }`}
              >
                {item.stepNumber}
              </div>

              <div className="bg-slate-50/50 hover:bg-slate-50 p-4 rounded-xl border border-slate-200/80 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h5 className="text-sm font-bold text-slate-900">{item.title}</h5>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 shrink-0 w-fit">
                    {item.estimatedDays}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1.5">
                  <span className="font-semibold text-slate-700">Official Portal:</span>
                  <span className="font-mono text-slate-600">{item.portalName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
