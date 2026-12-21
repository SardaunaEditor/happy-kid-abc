export class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private voiceEnabled = true;
  private musicTimer: number | null = null;
  private melodyStep = 0;

  // Cheerful C-major pentatonic music box melody
  private readonly lullabyNotes = [
    523.25, 659.25, 783.99, 659.25,
    880.0, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 783.99,
    659.25, 587.33, 523.25, 392.0,
  ];

  isMuted(): boolean {
    return this.muted;
  }

  isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopMusicLoop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore speech errors
        }
      }
    }
  }

  setVoiceEnabled(enabled: boolean): void {
    this.voiceEnabled = enabled;
  }

  toggleMuted(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * Lush marimba/glockenspiel note with warm fundamental + octave shimmer overtone.
   */
  private playBellNote(freq: number, duration = 0.36, gainPeak = 0.14, delay = 0): void {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime + delay;

    // Warm fundamental (triangle)
    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc1.connect(g1);
    g1.connect(this.ctx.destination);
    osc1.start(now);
    osc1.stop(now + duration + 0.04);

    // Bright glockenspiel harmonic overtone (sine at 2x frequency)
    const osc2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(gainPeak * 0.32, now + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);
    osc2.connect(g2);
    g2.connect(this.ctx.destination);
    osc2.start(now);
    osc2.stop(now + duration * 0.65);
  }

  /**
   * Tactile wooden toy-block click using short filtered tone burst.
   */
  private playWoodClick(pitch = 680, gainPeak = 0.12): void {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playPop(): void {
    this.playWoodClick(620 + Math.random() * 80, 0.11);
    this.playBellNote(523.25 + Math.random() * 60, 0.16, 0.07);
  }

  playSnapCorrect(comboIndex = 0): void {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const base = scale[comboIndex % scale.length];
    this.playWoodClick(820, 0.09);
    this.playBellNote(base, 0.34, 0.14, 0);
    this.playBellNote(base * 1.25, 0.32, 0.09, 0.055);
    this.playBellNote(base * 1.5, 0.42, 0.08, 0.11);
  }

  playWrongBoop(): void {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playHintChime(): void {
    this.playBellNote(783.99, 0.24, 0.09, 0);
    this.playBellNote(1046.5, 0.28, 0.09, 0.075);
    this.playBellNote(1318.51, 0.36, 0.07, 0.15);
  }

  playTrainWhistle(): void {
    this.playBellNote(587.33, 0.26, 0.1, 0);
    this.playBellNote(739.99, 0.26, 0.07, 0);
    this.playBellNote(587.33, 0.34, 0.1, 0.24);
    this.playBellNote(880.0, 0.34, 0.06, 0.24);
  }

  /**
   * Joyful ascending rainbow xylophone fanfare on puzzle completion!
   */
  playVictory(): void {
    const rainbowRun = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1318.51];
    rainbowRun.forEach((note, idx) => {
      this.playBellNote(note, 0.42, 0.12, idx * 0.065);
    });
    // Warm sparkling final C-major chord
    const chordDelay = rainbowRun.length * 0.065 + 0.04;
    this.playBellNote(523.25, 0.9, 0.09, chordDelay);
    this.playBellNote(659.25, 0.9, 0.08, chordDelay);
    this.playBellNote(783.99, 0.9, 0.08, chordDelay);
    this.playBellNote(1046.5, 1.0, 0.1, chordDelay);
  }

  /**
   * Gentle soft background music-box sparkle loop during active play.
   */
  startMusicLoop(): void {
    if (this.muted || this.musicTimer !== null || typeof window === 'undefined') return;
    this.musicTimer = window.setInterval(() => {
      if (this.muted || document.hidden) return;
      if (!this.ctx || this.ctx.state !== 'running') return;
      const note = this.lullabyNotes[this.melodyStep % this.lullabyNotes.length];
      this.playBellNote(note, 0.65, 0.022, 0);
      this.melodyStep += 1;
    }, 640);
  }

  stopMusicLoop(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  speak(phrase: string): void {
    if (this.muted || !this.voiceEnabled || typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(phrase);
      const voices = window.speechSynthesis.getVoices?.() ?? [];
      const friendlyVoice =
        voices.find((v) => /en-US/i.test(v.lang) && /samantha|google us|aria|zira|natural/i.test(v.name)) ||
        voices.find((v) => /en(-US|-GB)?/i.test(v.lang));
      if (friendlyVoice) utter.voice = friendlyVoice;
      utter.rate = 0.9;
      utter.pitch = 1.16;
      utter.volume = 0.92;
      utter.lang = 'en-US';
      window.speechSynthesis.speak(utter);
    } catch {
      // Gracefully ignore speech restrictions
    }
  }
}
