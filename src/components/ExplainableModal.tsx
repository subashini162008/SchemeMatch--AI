import React from 'react';
import { Scheme } from '../types';
import { CheckCircle2, XCircle, ShieldCheck, FileText, ArrowRight, X, Sparkles, Building2, Landmark, Percent } from 'lucide-react';

interface ExplainableModalProps {
  scheme: Scheme;
  onClose: () => void;
  onOpenDocuments: () => void;
}

export const ExplainableModal: React.FC<ExplainableModalProps> = ({ scheme, onClose, onOpenDocuments }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-900 to-slate-900 text-white flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Explainable AI Verification
              </span>
              <span className="text-xs text-slate-300 font-medium">{scheme.code}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">{scheme.name}</h2>
            <p className="text-xs text-emerald-200/80">{scheme.ministry}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Match Score Banner */}
        <div className="px-6 py-4 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex flex-col items-center justify-center shadow-md">
              <span className="text-lg font-black leading-none">{scheme.matchScore}%</span>
              <span className="text-[10px] font-medium opacity-90">Match</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Why do you match?</p>
              <p className="text-xs text-slate-600">
                AI verified your profile against verified gazette eligibility rules.
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-lg border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>5 / 5 Criteria Met</span>
          </div>
        </div>

        {/* Rules Breakdown List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Verified Eligibility Rules
            </h3>
            {scheme.rules.map((rule) => (
              <div
                key={rule.id}
                className={`p-3.5 rounded-xl border transition-all ${
                  rule.isSatisfied
                    ? 'bg-emerald-50/40 border-emerald-200/80 hover:border-emerald-300'
                    : 'bg-amber-50/40 border-amber-200/80'
                }`}
              >
                <div className="flex items-start gap-3">
                  {rule.isSatisfied ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{rule.title}</p>
                      <span className="text-[11px] font-mono text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded">
                        +{rule.weight}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{rule.description}</p>
                    
                    {/* User Value vs Requirement */}
                    <div className="mt-2.5 pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px]">
                      <div className="bg-white/80 p-2 rounded-lg border border-slate-100">
                        <span className="text-slate-500 block text-[10px]">Your Business Profile:</span>
                        <span className="font-semibold text-slate-800">{rule.userValue}</span>
                      </div>
                      <div className="bg-white/80 p-2 rounded-lg border border-slate-100">
                        <span className="text-slate-500 block text-[10px]">Scheme Requirement:</span>
                        <span className="font-semibold text-emerald-800">{rule.requiredValue}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scheme Financial Benefits Highlight */}
          <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Percent className="w-4 h-4" />
              <span>Financial Subsidy & Benefit Structure</span>
            </div>
            <p className="text-sm font-bold text-white">{scheme.financialBenefit}</p>
            <p className="text-xs text-slate-300">
              Max grant: <strong className="text-emerald-300">{scheme.maxSubsidy}</strong>. Backed by government credit guarantee.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenDocuments();
            }}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Check Document Readiness</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
