// Web Audio API & Speech Synthesis engine for cinematic video demo

class CinematicAudioEngine {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private isMuted: boolean = false;
  private isMusicPlaying: boolean = false;
  private musicInterval: number | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initVoices();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => {
          this.initVoices();
        };
      }
    }
  }

  private initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.voices = window.speechSynthesis.getVoices();
    // Prioritize Indian English voices (en-IN), or natural sounding English voices
    const inVoice = this.voices.find(v => v.lang.includes('en-IN') || v.name.toLowerCase().includes('india') || v.name.toLowerCase().includes('aditi') || v.name.toLowerCase().includes('kumar') || v.name.toLowerCase().includes('ravi') || v.name.toLowerCase().includes('neerja'));
    const naturalVoice = this.voices.find(v => (v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Neural') || v.name.includes('Siri'))));
    const fallbackEn = this.voices.find(v => v.lang.startsWith('en'));

    this.selectedVoice = inVoice || naturalVoice || fallbackEn || this.voices[0] || null;
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (this.voices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices();
    }
    return this.voices.filter(v => v.lang.startsWith('en') || v.lang.includes('IN') || v.lang.includes('hi'));
  }

  public setVoice(voiceName: string) {
    const found = this.voices.find(v => v.name === voiceName);
    if (found) {
      this.selectedVoice = found;
    }
  }

  public getSelectedVoice(): SpeechSynthesisVoice | null {
    return this.selectedVoice;
  }

  private ensureAudioContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
        this.masterGain = this.audioCtx.createGain();
        this.musicGain = this.audioCtx.createGain();

        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.8, this.audioCtx.currentTime);
        this.musicGain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);

        this.musicGain.connect(this.masterGain);
        this.masterGain.connect(this.audioCtx.destination);
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Play cinematic ambient soundscape
  public startCinematicMusic() {
    this.ensureAudioContext();
    if (!this.audioCtx || this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    this.playChordPad();

    // Loop harmonic chord progressions every 4.8 seconds
    this.musicInterval = window.setInterval(() => {
      if (this.isMusicPlaying) {
        this.playChordPad();
      }
    }, 4800);
  }

  public stopCinematicMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  private playChordPad() {
    if (!this.audioCtx || !this.musicGain || this.isMuted) return;

    const ctx = this.audioCtx;
    const chords = [
      [220.0, 277.18, 329.63, 440.0],   // A major / warm uplifting
      [196.0, 246.94, 293.66, 392.0],   // G major / open
      [174.61, 220.0, 261.63, 349.23],  // F major / cinematic
      [220.0, 261.63, 329.63, 440.0]    // A minor / resolute
    ];

    const randomChord = chords[Math.floor(Math.random() * chords.length)];
    const now = ctx.currentTime;

    randomChord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Low pass filter for soft warm ambient feel
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600 + idx * 100, now);

      // Soft envelope
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain!);

      osc.start(now);
      osc.stop(now + 4.6);
    });
  }

  // Sound effects
  public playClick() {
    this.ensureAudioContext();
    if (!this.audioCtx || !this.masterGain || this.isMuted) return;
    const ctx = this.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playMatchSuccessChime() {
    this.ensureAudioContext();
    if (!this.audioCtx || !this.masterGain || this.isMuted) return;
    const ctx = this.audioCtx;
    const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteTime = now + idx * 0.08;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.15, noteTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.8);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(noteTime);
      osc.stop(noteTime + 0.85);
    });
  }

  public playAlertChime() {
    this.ensureAudioContext();
    if (!this.audioCtx || !this.masterGain || this.isMuted) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(587.33, now + 0.15); // D5

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  // AI Voice narration with SpeechSynthesis
  public speak(text: string, onEnd?: () => void) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    this.stopVoice();

    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }
    utterance.rate = 1.0;
    utterance.pitch = 1.02;
    utterance.volume = 1.0;

    // Duck music when voice starts
    if (this.musicGain && this.audioCtx) {
      this.musicGain.gain.setTargetAtTime(0.08, this.audioCtx.currentTime, 0.2);
    }

    utterance.onend = () => {
      // Restore music volume
      if (this.musicGain && this.audioCtx) {
        this.musicGain.gain.setTargetAtTime(0.25, this.audioCtx.currentTime, 0.5);
      }
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      if (this.musicGain && this.audioCtx) {
        this.musicGain.gain.setTargetAtTime(0.25, this.audioCtx.currentTime, 0.5);
      }
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  public stopVoice() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.8, this.audioCtx.currentTime);
    }
    if (this.isMuted) {
      this.stopVoice();
    }
    return this.isMuted;
  }

  public isAudioMuted(): boolean {
    return this.isMuted;
  }

  public stopAll() {
    this.stopCinematicMusic();
    this.stopVoice();
  }
}

export const audioEngine = new CinematicAudioEngine();
