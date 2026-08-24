import React, { useState } from 'react';
import { Scheme, SchemeDocument } from '../types';
import { ShieldCheck, AlertTriangle, UploadCloud, CheckCircle2, ExternalLink, Sparkles, FileCheck, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audio';

interface DocumentGapCardProps {
  scheme: Scheme;
  onDocumentStatusChanged?: (updatedDocs: SchemeDocument[]) => void;
}

export const DocumentGapCard: React.FC<DocumentGapCardProps> = ({ scheme, onDocumentStatusChanged }) => {
  const [documents, setDocuments] = useState<SchemeDocument[]>(scheme.documents);
  const [isUploading, setIsUploading] = useState<string | null>(null);

  const missingCount = documents.filter(d => d.status === 'missing').length;
  const verifiedCount = documents.filter(d => d.status === 'verified').length;
  const readinessPercent = Math.round((verifiedCount / documents.length) * 100);

  const handleSimulatedUpload = (docId: string) => {
    audioEngine.playClick();
    setIsUploading(docId);
    setTimeout(() => {
      const updated = documents.map(d => {
        if (d.id === docId) {
          return { ...d, isUploaded: true, status: 'verified' as const };
        }
        return d;
      });
      setDocuments(updated);
      setIsUploading(null);
      audioEngine.playMatchSuccessChime();

      if (updated.filter(d => d.status === 'missing').length === 0) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      if (onDocumentStatusChanged) {
        onDocumentStatusChanged(updated);
      }
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      {/* Header with Readiness Score */}
      <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold tracking-tight">Required Documents & Readiness</h3>
          </div>
          <p className="text-xs text-slate-300 mt-0.5">
            Audit your papers before applying to guarantee instant bank and district clearance.
          </p>
        </div>

        {/* Readiness Meter */}
        <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl border border-white/15 backdrop-blur-xs">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block">
              Application Readiness
            </span>
            <span className="text-lg font-black text-emerald-300 leading-none">
              {readinessPercent}%
            </span>
          </div>
          <div className="w-10 h-10 rounded-full border-3 border-slate-700 flex items-center justify-center relative">
            <div
              className="absolute inset-0 rounded-full border-3 border-emerald-400 transition-all duration-700"
              style={{
                clipPath: `polygon(0 0, 100% 0, 100% ${readinessPercent}%, 0 ${readinessPercent}%)`
              }}
            />
            <span className="text-[10px] font-bold text-white z-10">{verifiedCount}/{documents.length}</span>
          </div>
        </div>
      </div>

      {/* AI Missing Document Alert Banner (Scene 6 specification) */}
      {missingCount > 0 && (
        <div className="p-4 bg-amber-50 border-b border-amber-200/80 flex items-start gap-3 animate-pulse">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-amber-900">
              You are missing {missingCount} required document{missingCount > 1 ? 's' : ''}.
            </p>
            <p className="text-xs text-amber-800/90 mt-0.5">
              Complete this requirement to improve your application readiness to 100%.
            </p>
          </div>
        </div>
      )}

      {/* Documents List */}
      <div className="p-5 space-y-3">
        {documents.map((doc) => {
          const isVerified = doc.status === 'verified';
          return (
            <div
              key={doc.id}
              className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isVerified
                  ? 'bg-slate-50/60 border-slate-200/80'
                  : 'bg-amber-50/30 border-amber-300 ring-2 ring-amber-400/20'
              }`}
            >
              <div className="flex items-start gap-3">
                {isVerified ? (
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-slate-900">{doc.name}</span>
                    {isVerified ? (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        ✓ Verified
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full">
                        ⚠ Missing Certificate
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{doc.description}</p>
                  <span className="text-[10px] text-slate-400 block mt-1">
                    Issuing Authority: <strong className="text-slate-600">{doc.authority}</strong>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                {doc.helpLink && !isVerified && (
                  <a
                    href={doc.helpLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 flex items-center gap-1 transition-all"
                  >
                    <span>FoSCoS Portal</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {isVerified ? (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Ready</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleSimulatedUpload(doc.id)}
                    disabled={isUploading === doc.id}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>{isUploading === doc.id ? 'Verifying...' : 'Upload & Verify'}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
