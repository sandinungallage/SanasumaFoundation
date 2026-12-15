// Device-generated calming soundscapes using Web Audio API (zero external audio or network needed).

class CalmSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.activeChannels = new Map();
    this.volume = 0.45;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  createNoiseBuffer(seconds = 3) {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * seconds;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      // Soft brown/pink-ish noise for natural warmth
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 3.2;
    }
    return buffer;
  }

  startSound(id) {
    this.ensureContext();
    if (this.activeChannels.has(id)) return;

    const nodes = [];
    const channelGain = this.ctx.createGain();
    channelGain.gain.value = 0.001;
    channelGain.connect(this.masterGain);

    if (id === 'rain') {
      const src = this.ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(4);
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.7;

      src.connect(filter);
      filter.connect(channelGain);
      src.start();
      channelGain.gain.setTargetAtTime(0.42, this.ctx.currentTime, 0.35);
      nodes.push(src, filter, channelGain);
    } else if (id === 'waves') {
      const src = this.ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(5);
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 460;

      const waveGain = this.ctx.createGain();
      waveGain.gain.value = 0.35;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.12; // ~8 second gentle tide
      const lfoDepth = this.ctx.createGain();
      lfoDepth.gain.value = 0.22;

      lfo.connect(lfoDepth);
      lfoDepth.connect(waveGain.gain);
      src.connect(filter);
      filter.connect(waveGain);
      waveGain.connect(channelGain);

      src.start();
      lfo.start();
      channelGain.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.4);
      nodes.push(src, lfo, filter, waveGain, lfoDepth, channelGain);
    } else if (id === 'breeze') {
      const src = this.ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(4);
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 520;
      filter.Q.value = 2.1;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.08;
      const lfoDepth = this.ctx.createGain();
      lfoDepth.gain.value = 180;

      lfo.connect(lfoDepth);
      lfoDepth.connect(filter.frequency);
      src.connect(filter);
      filter.connect(channelGain);

      src.start();
      lfo.start();
      channelGain.gain.setTargetAtTime(0.38, this.ctx.currentTime, 0.45);
      nodes.push(src, lfo, filter, lfoDepth, channelGain);
    } else if (id === 'bowl') {
      const freqs = [220, 440, 659.25];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = idx === 0 ? 0.16 : idx === 1 ? 0.06 : 0.025;
        osc.connect(g);
        g.connect(channelGain);
        osc.start();
        nodes.push(osc, g);
      });
      channelGain.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.6);
      nodes.push(channelGain);
    }

    this.activeChannels.set(id, { nodes, channelGain });
  }

  stopSound(id) {
    const channel = this.activeChannels.get(id);
    if (!channel || !this.ctx) return;

    const { nodes, channelGain } = channel;
    const now = this.ctx.currentTime;
    channelGain.gain.setTargetAtTime(0.0001, now, 0.18);

    setTimeout(() => {
      nodes.forEach((node) => {
        try {
          if (typeof node.stop === 'function') node.stop();
          node.disconnect();
        } catch {
          // ignore already stopped
        }
      });
    }, 450);

    this.activeChannels.delete(id);
  }

  stopAll() {
    Array.from(this.activeChannels.keys()).forEach((id) => this.stopSound(id));
  }
}

export const soundEngine = new CalmSoundEngine();
