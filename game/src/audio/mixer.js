// Mixer — one master gain feeding separate music and sfx buses.
// The core layer creates one AudioContext, hands it here, and then
// routes every sound through these three gains. Muting is a gain
// of zero, never a suspended context, so resume stays instant.
export class Mixer {
  constructor(ctx) {
    this.ctx = ctx || null;
    this.masterVolume = 0.8;
    this.musicVolume = 0.6;
    this.sfxVolume = 0.8;
    this.muted = false;
    if (!ctx) {
      this.master = null;
      this.music = null;
      this.sfx = null;
      return;
    }
    this.master = ctx.createGain();
    this.master.gain.value = this.masterVolume;
    this.master.connect(ctx.destination);
    this.music = ctx.createGain();
    this.music.gain.value = this.musicVolume;
    this.music.connect(this.master);
    this.sfx = ctx.createGain();
    this.sfx.gain.value = this.sfxVolume;
    this.sfx.connect(this.master);
  }

  setMaster(v) {
    this.masterVolume = Math.max(0, Math.min(1, v == null ? 0.8 : v));
    if (this.master) this.master.gain.value = this.muted ? 0 : this.masterVolume;
    return this.masterVolume;
  }

  setMusic(v) {
    this.musicVolume = Math.max(0, Math.min(1, v == null ? 0.6 : v));
    if (this.music) this.music.gain.value = this.musicVolume;
    return this.musicVolume;
  }

  setSfx(v) {
    this.sfxVolume = Math.max(0, Math.min(1, v == null ? 0.8 : v));
    if (this.sfx) this.sfx.gain.value = this.sfxVolume;
    return this.sfxVolume;
  }

  mute() {
    this.muted = true;
    if (this.master) this.master.gain.value = 0;
    return true;
  }

  unmute() {
    this.muted = false;
    if (this.master) this.master.gain.value = this.masterVolume;
    return false;
  }

  toggleMute() {
    if (this.muted) return this.unmute();
    return this.mute();
  }

  // Apply a full settings object at once: { master, music, sfx }.
  apply(settings) {
    if (!settings || typeof settings !== 'object') return this.volumes();
    if (settings.master != null) this.setMaster(settings.master);
    if (settings.music != null) this.setMusic(settings.music);
    if (settings.sfx != null) this.setSfx(settings.sfx);
    return this.volumes();
  }

  volumes() {
    return {
      master: this.masterVolume,
      music: this.musicVolume,
      sfx: this.sfxVolume,
      muted: this.muted,
    };
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') return this.ctx.resume();
    return Promise.resolve();
  }

  dispose() {
    if (this.music) { try { this.music.disconnect(); } catch (e) { /* noop */ } }
    if (this.sfx) { try { this.sfx.disconnect(); } catch (e) { /* noop */ } }
    if (this.master) { try { this.master.disconnect(); } catch (e) { /* noop */ } }
    this.music = null;
    this.sfx = null;
    this.master = null;
  }
}

export function createMixer(ctx) {
  return new Mixer(ctx);
}

export const DEFAULT_VOLUMES = { master: 0.8, music: 0.6, sfx: 0.8 };

