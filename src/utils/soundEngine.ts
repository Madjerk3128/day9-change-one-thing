// Cinematic Web Audio API score + subtle antique clock ticking + magical chimes
// Starts strictly on user interaction.

class FilmSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private isMusicRunning = false;
  private isTicking = false;
  private step = 0;
  private musicTimer: number | null = null;
  private tickTimer: number | null = null;

  // Warm nostalgic piano/pad melody in A major / F# minor
  private readonly score: Array<{ note: number; bass?: number; dur: number }> = [
    { note: 440.0, bass: 110.0, dur: 1.0 },   // A4
    { note: 554.37, dur: 1.0 },               // C#5
    { note: 659.25, dur: 1.0 },               // E5
    { note: 880.0, dur: 1.45 },               // A5
    { note: 739.99, bass: 92.5, dur: 1.0 },   // F#5
    { note: 659.25, dur: 1.0 },               // E5
    { note: 554.37, dur: 1.3 },               // C#5
    { note: 587.33, bass: 146.83, dur: 1.0 }, // D5
    { note: 659.25, dur: 1.0 },               // E5
    { note: 554.37, dur: 1.35 },              // C#5
    { note: 493.88, bass: 123.47, dur: 1.0 }, // B4
    { note: 440.0, dur: 1.5 },                // A4
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMusicRunning) return;
    this.isMusicRunning = true;
    this.scheduleScore();
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
  }

  public setClockTicking(active: boolean): void {
    if (active === this.isTicking) return;
    this.isTicking = active;
    if (!active && this.tickTimer !== null) {
      window.clearTimeout(this.tickTimer);
      this.tickTimer = null;
      return;
    }
    if (active) {
      this.scheduleTick();
    }
  }

  private scheduleScore(): void {
    if (!this.isMusicRunning) return;
    const item = this.score[this.step % this.score.length];
    this.step += 1;

    if (!this.isMuted) {
      this.playTone(item.note, 0.03, item.dur * 1.65, 'sine', 0);
      if (item.bass) {
        this.playTone(item.bass, 0.018, item.dur * 3.0, 'triangle', 0);
      }
    }

    this.musicTimer = window.setTimeout(() => this.scheduleScore(), item.dur * 1000);
  }

  private scheduleTick(): void {
    if (!this.isTicking) return;
    if (!this.isMuted) {
      this.playClockTick();
    }
    this.tickTimer = window.setTimeout(() => this.scheduleTick(), 1000);
  }

  private playClockTick(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1150, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);

    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  private playTone(
    freq: number,
    volume: number,
    duration: number,
    type: OscillatorType = 'sine',
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  public playRewindSweep(): void {
    if (this.isMuted) return;
    [880, 739.99, 659.25, 554.37, 440, 329.63].forEach((n, idx) => {
      this.playTone(n, 0.038, 0.55, 'sine', idx * 0.1);
    });
  }

  public playSceneChime(): void {
    if (this.isMuted) return;
    this.playTone(554.37, 0.036, 0.65, 'sine', 0);
    this.playTone(659.25, 0.038, 0.75, 'sine', 0.12);
    this.playTone(880.0, 0.04, 0.9, 'sine', 0.24);
  }

  public playHeartBloom(): void {
    if (this.isMuted) return;
    [440.0, 554.37, 659.25, 880.0, 1108.73, 1318.51].forEach((n, idx) => {
      this.playTone(n, 0.042, 1.15, 'sine', idx * 0.11);
    });
  }

  public stopAll(): void {
    this.setClockTicking(false);
    this.isMusicRunning = false;
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new FilmSoundEngine();
