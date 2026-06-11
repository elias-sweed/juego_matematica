import { useCallback, useRef } from 'react';

/**
 * Sonidos opcionales generados con Web Audio API (sin archivos externos).
 */
export function useSound() {
  const enabledRef = useRef(true);

  const playTone = useCallback(
    (frequency: number, duration: number, type: OscillatorType = 'sine') => {
      if (!enabledRef.current) return;

      try {
        const ctx = new AudioContext();
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
      } catch {
        // Audio no disponible — ignorar silenciosamente
      }
    },
    [],
  );

  const playSuccess = useCallback(() => {
    playTone(523, 0.15);
    setTimeout(() => playTone(659, 0.15), 100);
    setTimeout(() => playTone(784, 0.2), 200);
  }, [playTone]);

  const playError = useCallback(() => {
    playTone(330, 0.25, 'triangle');
  }, [playTone]);

  const playCelebration = useCallback(() => {
    const notes = [523, 587, 659, 698, 784, 880, 988];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.15), i * 120);
    });
  }, [playTone]);

  const toggleSound = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    return enabledRef.current;
  }, []);

  return { playSuccess, playError, playCelebration, toggleSound };
}
