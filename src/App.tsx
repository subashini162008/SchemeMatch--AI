/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppMode } from './types';
import { Header } from './components/Header';
import { CinematicVideoPlayer } from './components/CinematicVideoPlayer';
import { LiveAppDashboard } from './components/LiveAppDashboard';
import { Sparkles, Video, ShieldCheck, CheckCircle2, ArrowRight, BookOpen, Layers, Award } from 'lucide-react';
import { audioEngine } from './utils/audio';

export default function App() {
  const [mode, setMode] = useState<AppMode>('video_demo');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Header */}
      <Header mode={mode} onModeChange={setMode} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* VIEW 1: CINEMATIC DEMO VIDEO PLAYER (60-75s 8-Scene Simulation) */}
        {mode === 'video_demo' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Cinematic Video Player Frame */}
            <CinematicVideoPlayer
              onSwitchToLiveApp={() => {
                setMode('live_interactive');
                audioEngine.playClick();
              }}
            />

            {/* Quick Scene Breakdown Navigator below video */}
            <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-5 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-slate-100">
                    Cinematic Storyboard Breakdown (8 Scenes • 75s Demo)
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setMode('live_interactive');
                    audioEngine.playClick();
                  }}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
                >
                  <span>Test in Live Interactive App</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">0–8s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 1</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">The Problem (Search Maze)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">8–15s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 2</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Enter SchemeMatch AI</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">15–25s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 3</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Create Profile (Food Proc.)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">25–37s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 4</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">AI Scheme Matching (94%)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">37–47s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 5</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Explainable AI (5 Rules)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">47–56s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 6</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Document Gap (FSSAI)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">56–67s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 7</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Application Roadmap (83%)</p>
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">67–75s</span>
                  <p className="font-bold text-slate-200 mt-0.5">Scene 8</p>
                  <p className="text-[11px] text-slate-400 line-clamp-2">Final Impact & Logo</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: LIVE INTERACTIVE APP DASHBOARD */}
        {mode === 'live_interactive' && (
          <LiveAppDashboard
            onSwitchToVideo={() => {
              setMode('video_demo');
              audioEngine.playClick();
            }}
          />
        )}

      </main>

      {/* Clean Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 text-slate-400 py-6 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">SchemeMatch AI</span>
            <span className="text-slate-500">•</span>
            <span>Right Scheme. Right Entrepreneur. Right Time.</span>
          </div>
          <div className="text-slate-500 text-[11px]">
            AI-powered scheme discovery and eligibility matching for Indian small entrepreneurs.
          </div>
        </div>
      </footer>
    </div>
  );
}
