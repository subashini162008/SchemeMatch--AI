import React, { useState, useEffect, useRef } from 'react';
import { SCENES, TOTAL_DEMO_DURATION } from '../data/scenes';
import { SCHEMES_DATABASE, DEFAULT_DEMO_PROFILE } from '../data/schemes';
import {
  Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Minimize2,
  Sparkles, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight,
  MousePointer, ChevronRight, FileCheck, Layers, Award, Laptop, Clock
} from 'lucide-react';
import { audioEngine } from '../utils/audio';
import confetti from 'canvas-confetti';

interface CinematicVideoPlayerProps {
  onSwitchToLiveApp: () => void;
}

export const CinematicVideoPlayer: React.FC<CinematicVideoPlayerProps> = ({ onSwitchToLiveApp }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpokenSceneRef = useRef<number | null>(null);

  // Active scene calculation
  const currentScene = SCENES.find(
    (s) => currentTime >= s.startTime && currentTime < s.endTime
  ) || SCENES[SCENES.length - 1];

  // Timer loop for video playback
  useEffect(() => {
    let animationFrame: number;
    let lastTimestamp: number | null = null;

    const tick = (timestamp: number) => {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const delta = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      setCurrentTime((prev) => {
        const nextTime = prev + delta * playbackSpeed;
        if (nextTime >= TOTAL_DEMO_DURATION) {
          setIsPlaying(false);
          audioEngine.stopCinematicMusic();
          return TOTAL_DEMO_DURATION;
        }
        return nextTime;
      });

      if (isPlaying) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    if (isPlaying) {
      animationFrame = requestAnimationFrame(tick);
    }

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [isPlaying, playbackSpeed]);

  // Voiceover & SFX trigger per scene
  useEffect(() => {
    if (!isPlaying) return;

    const sceneId = currentScene.id;
    if (lastSpokenSceneRef.current !== sceneId) {
      lastSpokenSceneRef.current = sceneId;

      // Speak narration for this scene
      audioEngine.speak(currentScene.voiceoverScript);

      // Play special sound effects depending on the scene
      if (sceneId === 4) {
        setTimeout(() => audioEngine.playMatchSuccessChime(), 1500);
      } else if (sceneId === 5) {
        audioEngine.playClick();
      } else if (sceneId === 6) {
        setTimeout(() => audioEngine.playAlertChime(), 1200);
      } else if (sceneId === 8) {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  }, [currentScene, isPlaying]);

  const togglePlay = () => {
    if (currentTime >= TOTAL_DEMO_DURATION) {
      setCurrentTime(0);
      lastSpokenSceneRef.current = null;
    }

    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (nextState) {
      audioEngine.startCinematicMusic();
      lastSpokenSceneRef.current = null; // Re-trigger speech for current scene
    } else {
      audioEngine.stopCinematicMusic();
      audioEngine.stopVoice();
    }
  };

  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
    lastSpokenSceneRef.current = null;
    if (isPlaying) {
      const targetScene = SCENES.find(s => newTime >= s.startTime && newTime < s.endTime);
      if (targetScene) {
        audioEngine.speak(targetScene.voiceoverScript);
      }
    }
  };

  const jumpToScene = (sceneIndex: number) => {
    const target = SCENES[sceneIndex];
    if (target) {
      handleSeek(target.startTime + 0.1);
      audioEngine.playClick();
    }
  };

  const toggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Calculate cursor position and animation state per scene
  const sceneProgress = (currentTime - currentScene.startTime) / currentScene.duration;

  return (
    <div
      ref={containerRef}
      className={`relative w-full bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 select-none ${
        isFullscreen ? 'h-screen rounded-none' : 'aspect-[16/9] min-h-[520px]'
      }`}
    >
      {/* Top Bar / Brand Badge */}
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg pointer-events-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-white tracking-wide">SchemeMatch AI</span>
          <span className="text-[10px] font-mono text-emerald-400 border-l border-slate-700 pl-2">
            Cinematic Demo • 4K
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs font-semibold text-slate-200">
            Scene {currentScene.id} of 8: <span className="text-emerald-400">{currentScene.title}</span>
          </div>
          <button
            onClick={onSwitchToLiveApp}
            className="hidden sm:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <span>Try Live App</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ========================================================
          VIDEO CANVAS RENDERING AREA (SCENES 1 TO 8)
      ======================================================== */}
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-950">

        {/* SCENE 1: THE PROBLEM (0-8s) */}
        {currentScene.id === 1 && (
          <div className="relative w-full h-full flex items-center justify-center animate-in fade-in duration-500">
            {/* Background realistic entrepreneur workspace */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="/src/assets/images/entrepreneur_confused_1787567199741.jpg"
                alt="Entrepreneur overwhelmed by complex government scheme documents"
                className="w-full h-full object-cover filter brightness-[0.65] contrast-[1.05] scale-105 transition-transform duration-[8000ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            </div>

            {/* Floating Confusing Scheme Documents & Eligibility Jargon */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Document 1 */}
              <div
                className="absolute top-[18%] left-[10%] max-w-[220px] bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-300 shadow-xl transform -rotate-6 transition-all duration-1000"
                style={{
                  opacity: sceneProgress > 0.15 ? 1 : 0,
                  transform: `translateY(${sceneProgress * 15}px) rotate(-6deg)`
                }}
              >
                <div className="text-[10px] font-mono text-rose-700 font-bold uppercase">Gazette Notification #482</div>
                <div className="text-xs font-bold text-slate-800 mt-1">Special Eligibility Annexure IV</div>
                <p className="text-[10px] text-slate-600 mt-1 leading-tight">
                  "Applicants under clause 14(b) must satisfy 18 prerequisite criteria before Form 3B..."
                </p>
                <div className="mt-2 text-[10px] text-amber-700 font-bold">⚠ 42 Pages of Rules</div>
              </div>

              {/* Document 2 */}
              <div
                className="absolute bottom-[28%] right-[12%] max-w-[240px] bg-white/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-300 shadow-xl transform rotate-4 transition-all duration-1000"
                style={{
                  opacity: sceneProgress > 0.3 ? 1 : 0,
                  transform: `translateY(-${sceneProgress * 20}px) rotate(4deg)`
                }}
              >
                <div className="text-[10px] font-mono text-indigo-700 font-bold uppercase">DIC Central Subsidy Portal</div>
                <div className="text-xs font-bold text-slate-800 mt-1">Application Rejection Risk</div>
                <p className="text-[10px] text-slate-600 mt-1 leading-tight">
                  "Missing Form 12A or incorrect category classification will forfeit margin subsidy."
                </p>
                <div className="mt-2 text-[10px] text-rose-600 font-bold">✕ Confusing Criteria</div>
              </div>

              {/* Document 3 (Center Bottom) */}
              <div
                className="absolute top-[25%] right-[22%] max-w-[200px] bg-slate-900/90 text-white p-3 rounded-xl border border-slate-700 shadow-xl transform -rotate-3 transition-all duration-1000"
                style={{
                  opacity: sceneProgress > 0.45 ? 1 : 0,
                  transform: `scale(${1 + sceneProgress * 0.05}) rotate(-3deg)`
                }}
              >
                <div className="text-[10px] text-emerald-400 font-bold uppercase">1,400+ Govt Schemes</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">Which one applies to my food business?</div>
              </div>
            </div>

            {/* Cinematic Problem Text Overlay */}
            <div className="relative z-10 text-center px-6 max-w-2xl space-y-3">
              <div
                className="transition-all duration-700"
                style={{ opacity: sceneProgress < 0.5 ? 1 : 0.2 }}
              >
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
                  “Government support exists…”
                </h1>
              </div>
              <div
                className="transition-all duration-700"
                style={{ opacity: sceneProgress >= 0.45 ? 1 : 0, transform: `translateY(${sceneProgress >= 0.45 ? 0 : 15}px)` }}
              >
                <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight drop-shadow-lg">
                  “But finding the right scheme is difficult.”
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 font-medium">
                  Thousands of pages, complex clauses, and hidden document barriers.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 2: ENTER SCHEMEMATCH AI (8-15s) */}
        {currentScene.id === 2 && (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white animate-in zoom-in-95 duration-500">
            {/* Ambient glow */}
            <div className="absolute w-[500px] h-[300px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Laptop Frame Mockup */}
            <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-700/60 overflow-hidden text-slate-900">
              {/* Browser Window Header */}
              <div className="px-4 py-2.5 bg-slate-900 text-slate-300 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="px-4 py-0.5 rounded-md bg-slate-800 text-[11px] font-mono text-slate-300">
                  schemematch.ai/discover
                </div>
                <div className="text-[10px] text-emerald-400 font-bold">AI Active</div>
              </div>

              {/* Hero inside Dashboard */}
              <div className="p-8 sm:p-12 text-center bg-gradient-to-b from-slate-50 to-white flex flex-col items-center justify-center space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Explainable Government Scheme Intelligence</span>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                    SchemeMatch AI
                  </h1>
                  <p className="text-sm sm:text-lg font-medium text-slate-600 max-w-lg mx-auto">
                    Find the right government scheme for your business.
                  </p>
                </div>

                {/* Animated CTA Button with Simulated Cursor */}
                <div className="relative pt-2">
                  <button
                    className={`px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white shadow-xl flex items-center gap-2.5 transition-all duration-300 ${
                      sceneProgress > 0.6
                        ? 'bg-emerald-500 scale-95 ring-4 ring-emerald-300'
                        : 'bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    <span>Check My Eligibility</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Simulated Animated Cursor */}
                  <div
                    className="absolute z-30 transition-all duration-700 pointer-events-none"
                    style={{
                      left: sceneProgress < 0.5 ? '80%' : '52%',
                      top: sceneProgress < 0.5 ? '120%' : '50%',
                      transform: sceneProgress > 0.6 ? 'scale(0.85)' : 'scale(1)'
                    }}
                  >
                    <MousePointer className="w-7 h-7 text-slate-900 fill-white drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 3: CREATE ENTREPRENEUR PROFILE (15-25s) */}
        {currentScene.id === 3 && (
          <div className="relative w-full h-full flex items-center justify-center p-4 bg-slate-900 text-white animate-in fade-in duration-500">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
              {/* Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold">Entrepreneur Profile Intake</h3>
                  <p className="text-xs text-slate-400">Step 1 of 3: Business Information</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                  Instant Auto-Fill
                </div>
              </div>

              {/* Form Grid with typed animation fields */}
              <div className="p-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5 bg-slate-50/70">
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Business Type</span>
                  <div className="text-sm font-bold text-emerald-900 mt-0.5 flex items-center gap-1.5">
                    <span>Food Processing</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Location</span>
                  <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center gap-1.5">
                    <span>Tamil Nadu</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Business Stage</span>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">Existing</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Investment</span>
                  <div className="text-sm font-black text-slate-900 mt-0.5 font-mono">₹3,00,000</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Employees</span>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">3 Full-time</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Annual Turnover</span>
                  <div className="text-sm font-black text-slate-900 mt-0.5 font-mono">₹8,00,000</div>
                </div>
              </div>

              {/* Progress & AI Scanning Animation */}
              <div className="p-5 bg-white border-t border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
                    Analyzing your profile against 1,400+ Central & State Schemes…
                  </span>
                  <span className="font-mono font-bold text-emerald-600">
                    {Math.min(100, Math.round(sceneProgress * 110))}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, sceneProgress * 110)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 4: AI SCHEME MATCHING (25-37s) */}
        {currentScene.id === 4 && (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-950 text-white animate-in zoom-in-95 duration-500 overflow-y-auto">
            <div className="w-full max-w-3xl space-y-4">
              
              {/* AI Verification Criteria Ticks Banner */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 backdrop-blur-md">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-bold text-emerald-400 tracking-wide uppercase">
                      Analyzing eligibility…
                    </span>
                  </div>
                  <span className="text-xs font-bold text-white bg-emerald-600 px-2.5 py-0.5 rounded-full">
                    3 Suitable Schemes Found
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
                  <div className="bg-slate-800/80 p-2 rounded-lg text-slate-300 flex items-center gap-1.5 border border-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Business type ✓</span>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-lg text-slate-300 flex items-center gap-1.5 border border-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Location ✓</span>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-lg text-slate-300 flex items-center gap-1.5 border border-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Investment ✓</span>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-lg text-slate-300 flex items-center gap-1.5 border border-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Profile ✓</span>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-lg text-slate-300 flex items-center gap-1.5 border border-slate-700 col-span-2 sm:col-span-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Income criteria ✓</span>
                  </div>
                </div>
              </div>

              {/* 3 Ranked Suitable Scheme Cards (Scheme A 94% visually prominent) */}
              <div className="space-y-2.5">
                {/* Scheme A - 94% Prominent Highlight */}
                <div
                  className={`p-4 rounded-2xl border transition-all duration-500 flex items-center justify-between ${
                    sceneProgress > 0.3
                      ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border-emerald-500 shadow-xl shadow-emerald-900/30 scale-[1.02] ring-2 ring-emerald-500/50'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex flex-col items-center justify-center font-black shadow-lg">
                      <span className="text-base leading-none">94%</span>
                      <span className="text-[9px] font-bold uppercase">Match</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                          🥇 Scheme A • Top Recommendation
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-0.5">
                        PM Formalisation of Micro food processing Enterprises (PMFME)
                      </h4>
                      <p className="text-xs text-slate-300">
                        35% Credit-Linked Capital Subsidy up to ₹10,00,000
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span>View Breakdown</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Scheme B - 87% */}
                <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between opacity-85">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-200 flex flex-col items-center justify-center font-bold">
                      <span className="text-sm leading-none">87%</span>
                      <span className="text-[8px]">Match</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400">🥈 Scheme B</span>
                      <h4 className="text-xs font-bold text-white">Prime Minister Employment Generation Programme (PMEGP)</h4>
                      <p className="text-[11px] text-slate-400">Up to 35% Margin Money Subsidy for Manufacturing</p>
                    </div>
                  </div>
                </div>

                {/* Scheme C - 74% */}
                <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between opacity-75">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-300 flex flex-col items-center justify-center font-bold">
                      <span className="text-sm leading-none">74%</span>
                      <span className="text-[8px]">Match</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400">🥉 Scheme C</span>
                      <h4 className="text-xs font-bold text-white">Pradhan Mantri MUDRA Yojana (Kishore Loan)</h4>
                      <p className="text-[11px] text-slate-400">Collateral-Free Working Capital Loan up to ₹5 Lakhs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 5: EXPLAINABLE AI (37-47s) */}
        {currentScene.id === 5 && (
          <div className="relative w-full h-full flex items-center justify-center p-4 bg-slate-900 text-white animate-in zoom-in-95 duration-500">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                    94%
                  </div>
                  <div>
                    <h3 className="text-base font-bold">Why do you match?</h3>
                    <p className="text-xs text-emerald-300 font-medium">PMFME Scheme • Rule-by-Rule Transparency</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  Match Score: 94%
                </div>
              </div>

              {/* 5 Verified Criteria Checklist (Scene 5 exact words) */}
              <div className="p-6 space-y-2.5 bg-slate-50">
                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">Business type matches</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    Food Processing Units
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">Location is eligible</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    Tamil Nadu ODOP District
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">Investment is within the allowed range</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    ₹3,00,000 (≤ ₹10L Max)
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">Entrepreneur profile matches</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    Woman / Micro Proprietor
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">Income criteria satisfied</span>
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    ₹8,00,000 Turnover
                  </span>
                </div>
              </div>

              {/* Explainer Note */}
              <div className="px-6 py-3 bg-emerald-900 text-white text-xs flex items-center justify-between">
                <span className="text-emerald-200 font-medium">
                  Explainable AI guarantees zero hallucinations and audit-proof qualification.
                </span>
                <span className="font-bold text-white underline cursor-pointer">
                  View Source Policy →
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 6: DOCUMENT GAP DETECTION (47-56s) */}
        {currentScene.id === 6 && (
          <div className="relative w-full h-full flex items-center justify-center p-4 bg-slate-900 text-white animate-in fade-in duration-500">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
              {/* Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-base font-bold">Required Documents Audit</h3>
                </div>
                <span className="text-xs text-slate-300">Pre-Application Gap Analysis</span>
              </div>

              {/* Document List (Scene 6 specification) */}
              <div className="p-6 space-y-2.5 bg-slate-50">
                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
                  <span className="text-xs sm:text-sm font-bold text-slate-900">Business Registration</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    ✓ Verified
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
                  <span className="text-xs sm:text-sm font-bold text-slate-900">Bank Proof</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    ✓ Verified
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
                  <span className="text-xs sm:text-sm font-bold text-slate-900">Income Certificate</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    ✓ Verified
                  </span>
                </div>

                {/* Missing Document Highlight */}
                <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-400 flex items-center justify-between shadow-sm animate-pulse">
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-amber-950 block">Required Certificate (FSSAI Food License)</span>
                    <span className="text-[10px] text-amber-800">Mandatory for agro & food processing subsidy</span>
                  </div>
                  <span className="text-xs font-black text-amber-900 bg-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
                    ⚠ Missing
                  </span>
                </div>
              </div>

              {/* AI Guidance Box */}
              <div className="p-4 bg-gradient-to-r from-amber-900 to-slate-900 text-white flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold text-sm">
                  !
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-300">You are missing 1 required document.</p>
                  <p className="text-xs text-slate-200">
                    Complete this requirement to improve your application readiness to 100%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 7: APPLICATION ROADMAP (56-67s) */}
        {currentScene.id === 7 && (
          <div className="relative w-full h-full flex items-center justify-center p-4 bg-slate-900 text-white animate-in zoom-in-95 duration-500">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
              {/* Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold">Application Execution Roadmap</h3>
                  <p className="text-xs text-slate-300">Step-by-step progress timeline</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Application Readiness</span>
                  <span className="text-base font-black text-emerald-400 font-mono">83%</span>
                </div>
              </div>

              {/* Horizontal Progress Timeline */}
              <div className="p-6 bg-slate-50 space-y-4">
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                  <div className="p-2 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900">
                    <span className="text-xs font-bold block">Profile</span>
                    <span className="text-[10px] font-semibold text-emerald-700">✓ Done</span>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900">
                    <span className="text-xs font-bold block">Eligibility</span>
                    <span className="text-[10px] font-semibold text-emerald-700">✓ 94% Met</span>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900">
                    <span className="text-xs font-bold block">Documents</span>
                    <span className="text-[10px] font-semibold text-emerald-700">✓ 3/4 Verified</span>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-600 text-white shadow-md ring-2 ring-emerald-400">
                    <span className="text-xs font-bold block">Application</span>
                    <span className="text-[10px] font-semibold text-emerald-100">→ Current Step</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400">
                    <span className="text-xs font-bold block">Verification</span>
                    <span className="text-[10px]">District Review</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400">
                    <span className="text-xs font-bold block">Approval</span>
                    <span className="text-[10px]">Subsidy Credit</span>
                  </div>
                </div>

                {/* Next Step Callout */}
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Immediate Action</span>
                    <span className="text-sm font-bold text-slate-900">Next Step: Upload required document (FSSAI)</span>
                  </div>
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-xs">
                    Resolve Gap
                  </button>
                </div>
              </div>

              {/* Status footer */}
              <div className="px-6 py-3 bg-slate-900 text-slate-300 text-xs flex items-center justify-between">
                <span>Estimated approval time: <strong>30 working days</strong></span>
                <span className="text-emerald-400 font-semibold">Ready for submission</span>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 8: FINAL IMPACT (67-75s) */}
        {currentScene.id === 8 && (
          <div className="relative w-full h-full flex items-center justify-center animate-in fade-in duration-500">
            {/* Confident smiling entrepreneur workspace */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="/src/assets/images/entrepreneur_confident_1787567214838.jpg"
                alt="Smiling Indian entrepreneur looking happily at laptop screen with SchemeMatch AI"
                className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.05] scale-100 transition-transform duration-[8000ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/30" />
            </div>

            {/* Final Cinematic Zoom Logo and Taglines */}
            <div className="relative z-10 text-center px-6 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Empowering India's Micro Entrepreneurs</span>
              </div>

              <div className="space-y-1">
                <h1 className="text-3xl sm:text-6xl font-black tracking-tight text-white drop-shadow-xl">
                  SchemeMatch AI
                </h1>
                <p className="text-base sm:text-2xl font-bold text-emerald-400 tracking-wide drop-shadow-md">
                  “Right Scheme. Right Entrepreneur. Right Time.”
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                AI-powered scheme discovery and eligibility matching for entrepreneurs.
              </p>

              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  onClick={onSwitchToLiveApp}
                  className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-emerald-500/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Launch SchemeMatch AI Live</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          SYNCHRONIZED SUBTITLES / CAPTIONS BAR
      ======================================================== */}
      {showSubtitles && (
        <div className="absolute bottom-16 left-6 right-6 z-20 pointer-events-none flex justify-center">
          <div className="max-w-2xl bg-slate-950/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/10 text-center shadow-2xl">
            <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
              {currentScene.voiceoverScript}
            </p>
          </div>
        </div>
      )}

      {/* ========================================================
          VIDEO CONTROLS & TIMELINE BAR
      ======================================================== */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent p-3 sm:p-4 space-y-2">
        {/* Timeline Progress Bar with Scene Markers */}
        <div className="relative group cursor-pointer" onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const pct = Math.max(0, Math.min(1, clickX / rect.width));
          handleSeek(pct * TOTAL_DEMO_DURATION);
        }}>
          {/* Track */}
          <div className="w-full h-1.5 group-hover:h-2.5 bg-slate-700/80 rounded-full overflow-hidden transition-all">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
              style={{ width: `${(currentTime / TOTAL_DEMO_DURATION) * 100}%` }}
            />
          </div>

          {/* Scene Split Markers */}
          {SCENES.map((s) => (
            <div
              key={s.id}
              className="absolute top-0 bottom-0 w-0.5 bg-slate-900"
              style={{ left: `${(s.startTime / TOTAL_DEMO_DURATION) * 100}%` }}
              title={`Scene ${s.id}: ${s.title}`}
            />
          ))}
        </div>

        {/* Action Controls Row */}
        <div className="flex items-center justify-between text-white text-xs">
          {/* Left: Play/Pause, Rewind, Timecode, Scene Jumpers */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={togglePlay}
              className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-md cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
            </button>

            <button
              onClick={() => handleSeek(0)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <div className="font-mono text-xs text-slate-300">
              <span className="text-white font-bold">{formatTime(currentTime)}</span>
              <span className="text-slate-500"> / {formatTime(TOTAL_DEMO_DURATION)}</span>
            </div>

            {/* Quick Scene Buttons */}
            <div className="hidden md:flex items-center gap-1 pl-2 border-l border-slate-800">
              {SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => jumpToScene(idx)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                    currentScene.id === s.id
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  S{s.id}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Audio Narration Toggle, Speed, Subtitles, Fullscreen */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleMute}
              className={`p-1.5 rounded-lg transition-colors ${
                isMuted ? 'text-rose-400 bg-rose-950/50' : 'text-slate-300 hover:text-white'
              }`}
              title={isMuted ? 'Unmute AI Voice & Audio' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                showSubtitles ? 'bg-emerald-600 text-white' : 'text-slate-400 bg-slate-800'
              }`}
              title="Toggle Subtitles"
            >
              CC
            </button>

            {/* Speed Selector */}
            <select
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
              className="bg-slate-800 text-slate-200 text-[11px] font-semibold px-2 py-1 rounded-lg border border-slate-700 focus:outline-none"
            >
              <option value="0.75">0.75x</option>
              <option value="1">1.0x</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
            </select>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
