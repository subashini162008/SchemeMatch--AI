import React, { useState, useEffect } from 'react';
import { AppMode } from '../types';
import {
  Sparkles, Video, LayoutDashboard, Volume2, VolumeX,
  Info, ShieldCheck, Landmark, Globe2, HelpCircle
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface HeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export const Header: React.FC<HeaderProps> = ({ mode, onModeChange }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [infoModalOpen, setInfoModalOpen] = useState(false);

  useEffect(() => {
    const vList = audioEngine.getAvailableVoices();
    setVoices(vList);
    const curr = audioEngine.getSelectedVoice();
    if (curr) setSelectedVoiceName(curr.name);
  }, []);

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const vName = e.target.value;
    setSelectedVoiceName(vName);
    audioEngine.setVoice(vName);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
                SchemeMatch AI
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                India MSME AI
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-none hidden sm:block">
              Right Scheme. Right Entrepreneur. Right Time.
            </p>
          </div>
        </div>

        {/* Center Mode Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
          <button
            onClick={() => {
              onModeChange('video_demo');
              audioEngine.playClick();
            }}
            className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              mode === 'video_demo'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Cinematic Demo (75s)</span>
          </button>

          <button
            onClick={() => {
              onModeChange('live_interactive');
              audioEngine.playClick();
              audioEngine.stopVoice();
            }}
            className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              mode === 'live_interactive'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Live Interactive App</span>
          </button>
        </div>

        {/* Right Actions: Voice Selector & Mute */}
        <div className="flex items-center gap-2">
          {voices.length > 0 && (
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-xl border border-slate-200 text-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase">AI Voice:</span>
              <select
                value={selectedVoiceName}
                onChange={handleVoiceChange}
                className="bg-transparent text-[11px] font-semibold text-slate-700 focus:outline-none max-w-[120px] truncate"
              >
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace(/Google|Microsoft|Desktop|Natural/g, '').trim()}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleToggleMute}
            className={`p-2 rounded-xl border transition-all ${
              isMuted
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title={isMuted ? 'Unmute narration' : 'Mute narration'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setInfoModalOpen(true)}
            className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
            title="About SchemeMatch AI"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* About Info Modal */}
      {infoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold">About SchemeMatch AI</h3>
              </div>
              <button
                onClick={() => setInfoModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>SchemeMatch AI</strong> is an AI-powered platform that bridges the gap between marginalized, micro, and small entrepreneurs and verified government financial schemes.
            </p>

            <div className="space-y-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="font-bold text-slate-800">Core Features Demonstrated:</div>
              <ul className="space-y-1 text-slate-600 list-disc pl-4">
                <li><strong>Profile Analysis:</strong> Instant ingestion of business size, sector, location, and turnover.</li>
                <li><strong>Explainable Matching:</strong> Transparent rule evaluation showing <em>why</em> an entrepreneur matches.</li>
                <li><strong>Document Gap Detection:</strong> Pre-application audit flagging missing licenses (e.g. FSSAI) to prevent rejection.</li>
                <li><strong>Execution Roadmap:</strong> Step-by-step guidance from discovery to bank subsidy credit.</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setInfoModalOpen(false)}
                className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
