export type SpeechSpeed = 'normal' | 'slow';

export interface AudioState {
  isSpeaking: boolean;
  autoDubbing: boolean;
  speed: SpeechSpeed;
  sfxMuted: boolean;
  activeSpeechLabel: string;
}

type Listener = (state: AudioState) => void;

class MinecraftAudioEngine {
  private ctx: AudioContext | null = null;
  private listeners = new Set<Listener>();
  private state: AudioState = {
    isSpeaking: false,
    autoDubbing: true,
    speed: 'normal',
    sfxMuted: false,
    activeSpeechLabel: '',
  };
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private pendingWelcomeText: string | null = null;
  private interactionUnlocked = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        if (!this.interactionUnlocked) {
          this.interactionUnlocked = true;
          this.ensureAudioContext();
          if (this.pendingWelcomeText && this.state.autoDubbing) {
            const text = this.pendingWelcomeText;
            this.pendingWelcomeText = null;
            this.playChestOpen();
            this.speak(text, 'id-ID', 'Sambutan MauPintar');
          }
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private notify() {
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn({ ...this.state });
    return () => {
      this.listeners.delete(fn);
    };
  }

  getState(): AudioState {
    return { ...this.state };
  }

  setAutoDubbing(enabled: boolean) {
    this.state.autoDubbing = enabled;
    if (!enabled) {
      this.stopSpeaking();
    }
    this.notify();
  }

  toggleAutoDubbing() {
    this.setAutoDubbing(!this.state.autoDubbing);
    this.playClick();
  }

  toggleSpeed() {
    this.state.speed = this.state.speed === 'normal' ? 'slow' : 'normal';
    this.playClick();
    this.notify();
  }

  toggleSfxMuted() {
    this.state.sfxMuted = !this.state.sfxMuted;
    if (!this.state.sfxMuted) {
      this.playClick();
    }
    this.notify();
  }

  // Procedural Minecraft-style block & chime sound effects
  private playTone(freq: number, duration: number, type: OscillatorType, volume: number, delay = 0) {
    if (this.state.sfxMuted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(520, 0.055, 'square', 0.06, 0);
    this.playTone(740, 0.045, 'triangle', 0.05, 0.025);
  }

  playBlockPlace() {
    this.playTone(190, 0.07, 'square', 0.08, 0);
    this.playTone(280, 0.075, 'triangle', 0.07, 0.03);
  }

  playChestOpen() {
    this.playTone(330, 0.08, 'triangle', 0.08, 0);
    this.playTone(440, 0.09, 'triangle', 0.08, 0.07);
    this.playTone(587, 0.14, 'triangle', 0.09, 0.14);
  }

  playXpOrb() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.14, 'sine', 0.09, idx * 0.07);
    });
  }

  playWarning() {
    this.playTone(220, 0.14, 'sawtooth', 0.09, 0);
    this.playTone(165, 0.22, 'sawtooth', 0.1, 0.13);
  }

  scheduleInitialWelcome(text: string) {
    this.pendingWelcomeText = text;
    if (this.state.autoDubbing) {
      // Attempt immediate playback if browser allows, otherwise plays on first interaction
      this.speak(text, 'id-ID', 'Sambutan MauPintar', () => {
        // Autoplay succeeded
        this.pendingWelcomeText = null;
      });
    }
  }

  speak(
    text: string,
    lang: 'id-ID' | 'en-US' = 'id-ID',
    label = 'Suara Pemandu',
    onStarted?: () => void
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!text.trim()) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = this.state.speed === 'slow' ? 0.8 : 1.0;
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const prefix = lang.slice(0, 2).toLowerCase();
        const preferred =
          voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
        if (preferred) {
          utterance.voice = preferred;
        }
      }

      utterance.onstart = () => {
        this.state.isSpeaking = true;
        this.state.activeSpeechLabel = label;
        this.notify();
        if (onStarted) onStarted();
      };
      utterance.onend = () => {
        if (this.currentUtterance === utterance) {
          this.state.isSpeaking = false;
          this.state.activeSpeechLabel = '';
          this.currentUtterance = null;
          this.notify();
        }
      };
      utterance.onerror = () => {
        if (this.currentUtterance === utterance) {
          this.state.isSpeaking = false;
          this.state.activeSpeechLabel = '';
          this.currentUtterance = null;
          this.notify();
        }
      };

      this.currentUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    } catch {
      this.state.isSpeaking = false;
      this.notify();
    }
  }

  stopSpeaking() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.currentUtterance = null;
    this.state.isSpeaking = false;
    this.state.activeSpeechLabel = '';
    this.notify();
  }
}

export const audioEngine = new MinecraftAudioEngine();
