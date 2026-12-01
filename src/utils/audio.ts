import { AudioSettings } from '../types/game';

export type SoundEffect =
  | 'click'
  | 'pickup'
  | 'flyer'
  | 'switch'
  | 'keypad'
  | 'unlock'
  | 'error'
  | 'gavel'
  | 'victory';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private settings: AudioSettings = {
    bgmEnabled: true,
    sfxEnabled: true,
    bgmVolume: 0.35,
    sfxVolume: 0.55,
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public updateSettings(next: AudioSettings) {
    this.settings = { ...next };
    if (!next.bgmEnabled) {
      this.stopBgm();
    } else {
      this.startBgm();
    }
  }

  public getSettings(): AudioSettings {
    return this.settings;
  }

  public playSfx(effect: SoundEffect) {
    if (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.settings.sfxVolume * 0.28;

    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'sine',
      gainMult = 1,
      slideTo?: number
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + startOffset + duration);
      }
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol * gainMult, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    switch (effect) {
      case 'click':
        playTone(540, 0, 0.06, 'triangle', 0.45, 420);
        break;
      case 'switch':
        playTone(320, 0, 0.045, 'square', 0.35, 220);
        playTone(680, 0.03, 0.04, 'triangle', 0.3);
        break;
      case 'keypad':
        playTone(780, 0, 0.07, 'sine', 0.55);
        break;
      case 'pickup':
        playTone(523.25, 0, 0.12, 'triangle', 0.7);
        playTone(659.25, 0.07, 0.18, 'triangle', 0.7);
        break;
      case 'flyer':
        playTone(587.33, 0, 0.1, 'sine', 0.65);
        playTone(783.99, 0.07, 0.12, 'sine', 0.65);
        playTone(1046.5, 0.14, 0.24, 'sine', 0.7);
        break;
      case 'unlock':
        playTone(440, 0, 0.12, 'triangle', 0.65);
        playTone(554.37, 0.08, 0.14, 'triangle', 0.65);
        playTone(659.25, 0.16, 0.22, 'triangle', 0.75);
        playTone(880, 0.24, 0.3, 'sine', 0.65);
        break;
      case 'error':
        playTone(210, 0, 0.11, 'triangle', 0.55, 165);
        playTone(175, 0.1, 0.14, 'triangle', 0.5, 140);
        break;
      case 'gavel':
        playTone(150, 0, 0.14, 'triangle', 1.1, 75);
        playTone(280, 0, 0.07, 'sine', 0.6, 110);
        break;
      case 'victory': {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((n, idx) => playTone(n, idx * 0.11, 0.35, 'triangle', 0.7));
        break;
      }
    }
  }

  public startBgm() {
    if (!this.settings.bgmEnabled) return;
    if (this.bgmTimer !== null) return;

    // Gentle cozy late-night pastel study loop (Fmaj7 - Dm7 - Bbmaj7 - C7 feel)
    const melody = [
      349.23, 440.0, 523.25, 440.0,
      392.0, 440.0, 523.25, 659.25,
      587.33, 523.25, 440.0, 349.23,
      392.0, 440.0, 349.23, 0,
      293.66, 349.23, 440.0, 523.25,
      466.16, 440.0, 392.0, 349.23,
      329.63, 392.0, 440.0, 523.25,
      392.0, 349.23, 293.66, 0,
    ];

    const tick = () => {
      if (!this.settings.bgmEnabled) return;
      const ctx = this.ctx;
      if (ctx && ctx.state === 'running' && this.settings.bgmVolume > 0) {
        const freq = melody[this.bgmStep % melody.length];
        if (freq > 0) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          const v = this.settings.bgmVolume * 0.085;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(v, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.75);
        }
        this.bgmStep += 1;
      }
    };

    this.bgmTimer = window.setInterval(tick, 680);
  }

  public stopBgm() {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public unlockAudio() {
    this.ensureContext();
    if (this.settings.bgmEnabled) {
      this.startBgm();
    }
  }
}

export const soundEngine = new SoundEngine();
