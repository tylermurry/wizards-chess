// Pass short mono buffers to the modem without routing the mic to speakers.
class Input extends AudioWorkletProcessor {
  constructor() {
    super();
    this.chunk = new Float32Array(1024);
    this.used = 0;
  }
  process(inputs) {
    const mono = inputs[0][0];
    if (mono)
      for (const x of mono) {
        this.chunk[this.used++] = x;
        if (this.used === 1024) {
          this.port.postMessage(this.chunk, [this.chunk.buffer]);
          this.chunk = new Float32Array(1024);
          this.used = 0;
        }
      }
    return true;
  }
}
registerProcessor("pair-input", Input);
