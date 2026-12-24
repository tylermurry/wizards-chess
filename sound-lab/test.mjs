import { toModem } from "./resample.js";
import assert from "node:assert/strict";
import factory from "ggwave";
import { pack, unpack } from "./packet.js";
import { decodeSignal } from "../lan.js";
const g = await factory({ print: () => {}, printErr: () => {} });
g.disableLog();
const id = "12".repeat(12);
for (const offer of [true, false]) {
  const original =
    (offer ? "WC1-I-" : "WC1-R-") +
    btoa(
      JSON.stringify([
        id,
        "0",
        "ab8+",
        "P".repeat(24),
        "FA".repeat(32),
        offer ? "actpass" : "active",
        5000,
        [
          ["12345678-abcd-abcd-1234-123456789abc.local", 56789, 2113937151],
          ["192.168.2.10", 43992, 2113937150],
        ],
      ]),
    );
  const packet = pack(original);
  assert.equal(unpack(packet, offer), original);
  assert.throws(() => unpack(packet, !offer));
  assert.throws(() => unpack(packet.slice(0, 18), offer));
  for (const speed of ["FASTEST", "FAST"]) {
    const tx = g.init(g.getDefaultParameters());
    const data = g.encode(
      tx,
      packet,
      g.ProtocolId["GGWAVE_PROTOCOL_AUDIBLE_" + speed],
      25,
    );
    const wave = new Float32Array(
      data.buffer,
      data.byteOffset,
      data.byteLength / 4,
    ).slice();
    g.free(tx);
    for (const rate of [48000, 44100]) {
      const rx = g.init(g.getDefaultParameters());
      let result,
        seed = 33;
      function sample(j) {
        const i = Math.floor(j);
        return (wave[i] || 0) * (1 - (j - i)) + (wave[i + 1] || 0) * (j - i);
      }
      const chunk = new Float32Array(1024);
      const feed = toModem(rate, (chunk) => {
        const v = g.decode(rx, new Uint8Array(chunk.buffer));
        if (v.length)
          result = new Uint8Array(v.buffer, v.byteOffset, v.length).slice();
      });
      for (let n = 0; n < rate * (wave.length / 48000 + 1); n += 1024) {
        for (let k = 0; k < 1024; k++) {
          const j = ((n + k) * 48000) / rate - 6167;
          seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
          chunk[k] =
            0.22 * sample(j) +
            0.047 * sample(j - 691) +
            0.003 * (seed / 4294967296 - 0.5);
        }
        feed(chunk);
      }
      g.free(rx);
      assert.deepEqual(result, packet);
      decodeSignal(unpack(result, offer), offer ? "offer" : "answer", id);
      console.log(
        offer ? "Invitation" : "Reply",
        rate,
        speed,
        packet.length,
        "bytes",
        (wave.length / 48000).toFixed(2),
        "s · passed",
      );
    }
  }
}
