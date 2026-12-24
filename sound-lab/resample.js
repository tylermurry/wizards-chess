// Keep the decoder at its native 48 kHz. Carry fractional phase across
// worklet messages so a 44.1 kHz microphone cannot shift packet timing.
export function toModem(rate, consume) {
  if (rate === 48000) return consume;
  const step = rate / 48000,
    buffer = new Float32Array(1024);
  let previous = 0,
    phase = 0,
    used = 0;
  return (samples) => {
    for (const value of samples) {
      while (phase < 1) {
        buffer[used++] = previous + (value - previous) * phase;
        if (used === buffer.length) {
          consume(buffer);
          used = 0;
        }
        phase += step;
      }
      phase -= 1;
      previous = value;
    }
  };
}
