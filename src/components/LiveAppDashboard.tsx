import React, { useState } from 'react';
import { EntrepreneurProfile, Scheme, SchemeDocument } from '../types';
import { DEFAULT_DEMO_PROFILE, SCHEMES_DATABASE } from '../data/schemes';
import { ExplainableModal } from './ExplainableModal';
import { DocumentGapCard } from './DocumentGapCard';
import { RoadmapTimeline } from './RoadmapTimeline';
import { AiAdvisorChat } from './AiAdvisorChat';
import {
  Sparkles, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight,
  RotateCcw, SlidersHorizontal, Building2, MapPin, IndianRupee, Users,
  Layers, Download, MessageSquare, ExternalLink, HelpCircle
} from 'lucide-react';
import { audioEngine } from '../utils/audio';
import confetti from 'canvas-confetti';

interface LiveAppDashboardProps {
  onSwitchToVideo: () => void;
}

export const LiveAppDashboard: React.FC<LiveAppDashboardProps> = ({ onSwitchToVideo }) => {
  const [profile, setProfile] = useState<EntrepreneurProfile>(DEFAULT_DEMO_PROFILE);
  const [selectedScheme, setSelectedScheme] = useState<Scheme>(SCHEMES_DATABASE[0]);
  const [explainableModalOpen, setExplainableModalOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'schemes' | 'documents' | 'roadmap' | 'advisor'>('schemes');
  const [isMatching, setIsMatching] = useState<boolean>(false);
  const [documentStatusMap, setDocumentStatusMap] = useState<{ [schemeId: string]: SchemeDocument[] }>({
    [SCHEMES_DATABASE[0].id]: SCHEMES_DATABASE[0].documents
  });

  // Calculate live readiness percent for selected scheme
  const currentDocs = documentStatusMap[selectedScheme.id] || selectedScheme.documents;
  const verifiedCount = currentDocs.filter(d => d.status === 'verified').length;
  const readinessPercent = Math.round((verifiedCount / currentDocs.length) * 100);

  const handleProfileChange = <K extends keyof EntrepreneurProfile>(field: K, value: EntrepreneurProfile[K]) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleRunMatching = () => {
    audioEngine.playClick();
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      audioEngine.playMatchSuccessChime();
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
    }, 600);
  };

  // Preset profiles for quick testing
  const presets = [
    {
      label: 'Meera (Food Processing, TN)',
      profile: DEFAULT_DEMO_PROFILE
    },
    {
      label: 'Ravi (Handloom, Varanasi)',
      profile: {
        ...DEFAULT_DEMO_PROFILE,
        name: 'Ravi Verma',
        businessName: 'Varanasi Heritage Handloom Weaves',
        businessType: 'Handloom & Textile Weaving',
        sector: 'Textiles & Handicrafts',
        location: 'Varanasi, Uttar Pradesh',
        state: 'Uttar Pradesh',
        investment: 250000,
        annualTurnover: 650000,
        employees: 2,
        socialCategory: 'OBC' as const
      }
    },
    {
      label: 'Priya (Cold Storage, Pune)',
      profile: {
        ...DEFAULT_DEMO_PROFILE,
        name: 'Priya Shinde',
        businessName: 'Sahyadri Micro Cold Chain & Agro',
        businessType: 'Agri Warehousing & Cold Chain',
        sector: 'Agro Logistics',
        location: 'Pune, Maharashtra',
        state: 'Maharashtra',
        investment: 800000,
        annualTurnover: 2200000,
        employees: 5,
        socialCategory: 'General' as const
      }
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner with Quick Actions */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Live Scheme Eligibility Engine
            </span>
            <span className="text-xs text-slate-300">Gazette Rules Verified</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">SchemeMatch AI Portal</h2>
          <p className="text-xs sm:text-sm text-emerald-200/80 max-w-xl">
            Analyze your business parameters against Indian central & state government schemes with complete explainable transparency.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onSwitchToVideo}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 flex items-center gap-1.5 transition-all"
          >
            <span>Watch Cinematic Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Profile Intake & Live Scheme Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column: Business Profile Form (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Entrepreneur Profile</h3>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Editable Parameters</span>
            </div>

            {/* Quick Presets */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Load Preset Profiles
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setProfile(p.profile);
                      audioEngine.playClick();
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                      profile.name === p.profile.name
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Profile Input Controls */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-600 font-semibold block mb-1">Business Type</label>
                <input
                  type="text"
                  value={profile.businessType}
                  onChange={(e) => handleProfileChange('businessType', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">State / Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => handleProfileChange('location', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">Area Type</label>
                  <select
                    value={profile.areaType}
                    onChange={(e) => handleProfileChange('areaType', e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-900"
                  >
                    <option value="Rural">Rural (35% Subsidy)</option>
                    <option value="Semi-Urban">Semi-Urban</option>
                    <option value="Urban">Urban (25% Subsidy)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">Investment (₹)</label>
                  <input
                    type="number"
                    value={profile.investment}
                    onChange={(e) => handleProfileChange('investment', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">Turnover (₹)</label>
                  <input
                    type="number"
                    value={profile.annualTurnover}
                    onChange={(e) => handleProfileChange('annualTurnover', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">Employees</label>
                  <input
                    type="number"
                    value={profile.employees}
                    onChange={(e) => handleProfileChange('employees', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">Category</label>
                  <select
                    value={profile.socialCategory}
                    onChange={(e) => handleProfileChange('socialCategory', e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-900"
                  >
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="General">General</option>
                    <option value="Minority">Minority</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Run Match Button */}
            <button
              onClick={handleRunMatching}
              disabled={isMatching}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isMatching ? 'Analyzing Eligibility Matrix...' : 'Re-Match Government Schemes'}</span>
            </button>
          </div>

          {/* Quick AI Advisor Trigger Box */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-950 block">Need Scheme Guidance?</span>
              <span className="text-[11px] text-emerald-800">Ask the AI Advisor in real-time</span>
            </div>
            <button
              onClick={() => setActiveTab('advisor')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Open Chat</span>
            </button>
          </div>
        </div>

        {/* Right Column: Scheme Results, Documents & Roadmap (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'schemes'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Matched Schemes ({SCHEMES_DATABASE.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'documents'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Document Gap Audit</span>
              {readinessPercent < 100 && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'roadmap'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Application Roadmap</span>
            </button>

            <button
              onClick={() => setActiveTab('advisor')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'advisor'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>AI Scheme Advisor</span>
            </button>
          </div>

          {/* TAB 1: MATCHED SCHEMES */}
          {activeTab === 'schemes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Suitable Government Schemes</h3>
                  <p className="text-xs text-slate-500">
                    Ranked by explainable qualification score for {profile.businessType}.
                  </p>
                </div>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  Top Match: 94%
                </span>
              </div>

              <div className="space-y-3.5">
                {SCHEMES_DATABASE.map((scheme, idx) => {
                  const isTop = idx === 0;
                  return (
                    <div
                      key={scheme.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isTop
                          ? 'bg-white border-emerald-500 shadow-lg ring-2 ring-emerald-500/20'
                          : 'bg-white border-slate-200/90 shadow-xs hover:border-slate-300'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 font-black shadow-md ${
                              isTop
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-800 text-slate-200'
                            }`}
                          >
                            <span className="text-lg leading-none">{scheme.matchScore}%</span>
                            <span className="text-[9px] font-bold uppercase tracking-wider opacity-90">Match</span>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                                {scheme.badge}
                              </span>
                              <span className="text-xs font-semibold text-slate-500">{scheme.code}</span>
                            </div>
                            <h4 className="text-base font-bold text-slate-900">{scheme.fullName}</h4>
                            <p className="text-xs text-slate-500">{scheme.ministry}</p>
                          </div>
                        </div>

                        {/* Financial Benefit Badge */}
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-right shrink-0">
                          <span className="text-[10px] font-bold uppercase text-slate-400 block">
                            Financial Benefit
                          </span>
                          <span className="text-xs font-bold text-emerald-700 block">
                            {scheme.financialBenefit}
                          </span>
                        </div>
                      </div>

                      {/* Criteria Highlights */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-slate-600 flex-wrap">
                          {scheme.rules.slice(0, 3).map((r) => (
                            <span key={r.id} className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/60">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>{r.title}</span>
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedScheme(scheme);
                              setExplainableModalOpen(true);
                              audioEngine.playClick();
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <span>Why do you match?</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: DOCUMENT GAP AUDIT */}
          {activeTab === 'documents' && (
            <DocumentGapCard
              scheme={selectedScheme}
              onDocumentStatusChanged={(updated) => {
                setDocumentStatusMap(prev => ({ ...prev, [selectedScheme.id]: updated }));
              }}
            />
          )}

          {/* TAB 3: APPLICATION ROADMAP */}
          {activeTab === 'roadmap' && (
            <RoadmapTimeline
              scheme={selectedScheme}
              readinessPercent={readinessPercent}
            />
          )}

          {/* TAB 4: AI ADVISOR */}
          {activeTab === 'advisor' && (
            <AiAdvisorChat
              profile={profile}
              activeScheme={selectedScheme}
            />
          )}

        </div>
      </div>

      {/* Explainable AI Modal */}
      {explainableModalOpen && (
        <ExplainableModal
          scheme={selectedScheme}
          onClose={() => setExplainableModalOpen(false)}
          onOpenDocuments={() => {
            setExplainableModalOpen(false);
            setActiveTab('documents');
          }}
        />
      )}
    </div>
  );
};
