/**
 * Triggers a web-based haptic vibration if supported by the device.
 * Emulates taptic-style high-fidelity click sound effects as desktop haptics.
 */
export function triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'click' | 'double' | 'tick' | 'pop') {
  // Mobile physical vibration haptic
  if (typeof window !== 'undefined' && window.navigator && typeof window.navigator.vibrate === 'function') {
    try {
      switch (type) {
        case 'light':
        case 'click':
        case 'tick':
        case 'pop':
          window.navigator.vibrate(12);
          break;
        case 'medium':
          window.navigator.vibrate(30);
          break;
        case 'heavy':
          window.navigator.vibrate(60);
          break;
        case 'success':
          window.navigator.vibrate([15, 30, 15]);
          break;
        case 'error':
          window.navigator.vibrate([40, 45, 80]);
          break;
        case 'double':
          window.navigator.vibrate([12, 24, 12]);
          break;
        default:
          window.navigator.vibrate(15);
      }
    } catch (e) {
      // Ignored
    }
  }

  // Desktop synthetic click-audio feedback
  if (typeof window !== 'undefined') {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        // Do not force resume to comply with browser autoplay constraints
        return;
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'light' || type === 'click' || type === 'tick' || type === 'pop') {
        osc.type = 'sine';
        const startFreq = type === 'pop' ? 900 : 1300;
        const endFreq = type === 'pop' ? 600 : 900;
        osc.frequency.setValueAtTime(startFreq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(endFreq, audioCtx.currentTime + 0.02);

        gain.gain.setValueAtTime(0.008, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.02);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.02);
      } else if (type === 'medium') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(950, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(550, audioCtx.currentTime + 0.04);

        gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
      } else if (type === 'heavy') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(750, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(350, audioCtx.currentTime + 0.07);

        gain.gain.setValueAtTime(0.018, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.07);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.07);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(780, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1100, audioCtx.currentTime + 0.06);

        gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.06);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);

        setTimeout(() => {
          try {
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(1100, audioCtx.currentTime);
            osc2.frequency.exponentialRampToValueAtTime(1500, audioCtx.currentTime + 0.06);

            gain2.gain.setValueAtTime(0.01, audioCtx.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.06);

            osc2.start();
            osc2.stop(audioCtx.currentTime + 0.06);
          } catch (err) {}
        }, 60);
      } else if (type === 'error') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
      }
    } catch (e) {
      // Fail silently
    }
  }
}
