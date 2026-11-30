/**
 * Original procedural cozy holiday soundscape synthesized purely via
 * the browser's Web Audio API — zero copyrighted recordings or external files.
 * Layers soft low-pass hearth warmth with gentle winter chime notes.
 */

const CHIME_NOTES_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];

class CozyAmbientEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private chimeIntervalId: number | null = null;
  private running = false;
  private noteIndex = 0;

  start(): boolean {
    if (this.running) return true;
    if (typeof window === 'undefined') return false;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      const ctx = this.ctx ?? new AudioCtx();
      this.ctx = ctx;

      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.5);
      master.connect(ctx.destination);
      this.masterGain = master;

      // 1. Soft warm hearth murmur (filtered brownian-style noise)
      const bufferSeconds = 2;
      const sampleRate = ctx.sampleRate;
      const frameCount = sampleRate * bufferSeconds;
      const buffer = ctx.createBuffer(1, frameCount, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < frameCount; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 1.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.045;

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);
      noise.start();
      this.noiseSource = noise;

      // 2. Gentle periodic music-box holiday chimes
      this.playChimeNote();
      this.chimeIntervalId = window.setInterval(() => {
        if (document.hidden) return;
        this.playChimeNote();
      }, 3200);

      this.running = true;
      return true;
    } catch {
      this.stop();
      return false;
    }
  }

  private playChimeNote() {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const freq =
      CHIME_NOTES_HZ[(this.noteIndex * 2 + Math.floor(Math.random() * 2)) % CHIME_NOTES_HZ.length];
    this.noteIndex += 1;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.024, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.3);
  }

  stop() {
    this.running = false;

    if (this.chimeIntervalId !== null) {
      window.clearInterval(this.chimeIntervalId);
      this.chimeIntervalId = null;
    }

    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // Already stopped
      }
      this.noiseSource = null;
    }

    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(
          this.masterGain.gain.value,
          this.ctx.currentTime,
        );
        this.masterGain.gain.linearRampToValueAtTime(
          0.0001,
          this.ctx.currentTime + 0.15,
        );
        this.masterGain.disconnect();
      } catch {
        // Ignore cleanup errors
      }
      this.masterGain = null;
    }
  }
}

export const cozyAmbientEngine = new CozyAmbientEngine();
