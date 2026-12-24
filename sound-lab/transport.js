import { toModem } from "./resample.js";
import factory from "ggwave";
import { connection } from "../lan.js";
import { pack, unpack } from "./packet.js";

let modem;
function getModem() {
  return (modem ??= factory({ print: () => {}, printErr: () => {} }).then(
    (g) => {
      g.disableLog();
      return g;
    },
  ));
}
export function pairSound(
  host,
  slow,
  { display, log, meter, connected, failed, worklet },
) {
  let ctx,
    stream,
    input,
    source,
    peer,
    g,
    instance,
    active = true,
    receiving = false,
    timeout,
    retry,
    offer,
    answer,
    attempts = 0,
    interval,
    started,
    peak = 0,
    linked = false;

  function release() {
    receiving = false;
    clearTimeout(retry);
    clearInterval(interval);
    if (input) {
      input.port.onmessage = null;
      input.disconnect();
      input = null;
    }
    source?.disconnect();
    stream?.getTracks().forEach((t) => t.stop());
    if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
    if (instance != null && instance >= 0) g.free(instance);
    instance = null;
    meter(null);
  }
  function cancel() {
    active = false;
    clearTimeout(timeout);

    release();
    peer?.close();
  }
  function fail(reason) {
    if (!active) return;
    if (!linked) cancel();
    failed(reason);
  }
  function deadline(seconds, reason) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fail(reason), seconds * 1000);
  }
  function error(e) {
    const messages = {
      NotAllowedError:
        "Allow microphone access for this page in the browser and device settings. Then try again.",
      NotFoundError:
        "No microphone found. Check your input device and try again.",
      NotReadableError:
        "The microphone is busy. Close any calls or other apps using it and try again.",
      OverconstrainedError:
        "The microphone does not support this configuration.",
    };
    fail(
      messages[e.name] ||
        e.message ||
        "This browser could not start sound pairing.",
    );
  }
  function open(session) {
    if (!active) return session.close();
    linked = true;
    clearTimeout(timeout);
    release();
    connected(session);
  }
  function connecting() {
    if (!active || linked) return;
    release();
    display(
      "Linking boards",
      "Tones exchanged. Checking the local network with the microphones off.",
    );
    deadline(
      22,
      "The sound exchange finished, but the network link timed out. Check Wi-Fi isolation and local network permissions.",
    );
  }
  function listen() {
    receiving = true;
    started = performance.now();
    peak = 0;
    const secondsLeft = host && attempts < 3 ? 12 : host ? 20 : answer ? 37 : 55;
    meter(0, "Pairing", secondsLeft);
    display(
      "Finding " + (host ? "Black" : "White"),
      "Choose " + (host ? "Black" : "White") + " on the other device. Keep both pages open and the devices close.",
    );
    if (host && attempts < 3) {
      clearTimeout(timeout);
      retry = setTimeout(() => {
        if (!active || linked || !receiving) return;
        receiving = false;
        clearInterval(interval);
        meter(null);
        try { send(offer); } catch (e) { error(e); }
      }, secondsLeft * 1000);
    } else {
      deadline(secondsLeft, "Could not connect. Check that you chose opposite colors and both devices can hear each other. Try again or choose Other options.");
    }
    interval = setInterval(() => {
      const seconds = Math.floor((performance.now() - started) / 1000);
      meter(
        Math.min(1, Math.sqrt(peak) * 1.6),
        peak > 0.92
          ? "Too loud"
          : peak > 0.025
            ? "Input detected"
            : "Pairing",
        secondsLeft - seconds,
      );
      peak = 0;
    }, 180);
  }
  function send(code) {
    if (!active || linked) return;
    if (host) attempts++;
    const protocol =
      g.ProtocolId[
        slow
          ? "GGWAVE_PROTOCOL_AUDIBLE_FAST"
          : "GGWAVE_PROTOCOL_AUDIBLE_FASTEST"
      ];
    const data = pack(code);
    const wave = g.encode(instance, data, protocol, 25);
    if (!wave.length) throw Error("Could not encode the sound packet.");
    const samples = new Float32Array(
      wave.buffer,
      wave.byteOffset,
      wave.byteLength / 4,
    );
    const buffer = ctx.createBuffer(1, samples.length, 48000);
    buffer.copyToChannel(samples, 0);
    const tx = ctx.createBufferSource();
    tx.buffer = buffer;
    tx.connect(ctx.destination);
    display(
      "Pairing automatically",
      "Playing " +
        buffer.duration.toFixed(1) +
        " seconds of data tones. Keep the devices close.",
    );
    deadline(
      20,
      "Audio playback stalled. Keep both browsers visible and try again.",
    );
    tx.onended = () => {
      if (!active || linked) return;
      log(
        (host ? "Invitation" : "Reply") + " played · " + data.length + " bytes",
      );
      listen();
    };
    tx.start(ctx.currentTime + 0.65);
  }
  async function received(signal) {
    receiving = false;
    clearTimeout(retry);
    clearTimeout(timeout);
    clearInterval(interval);
    meter(null);
    log(host ? "Reply decoded" : "Invitation decoded");
    deadline(
      12,
      "The sound arrived but WebRTC setup stalled. Restart both sides.",
    );
    // Repeat the same answer if the first reply was missed.
    if (!host && answer) return send(answer);
    if (!host) offer = signal;
    const reply = await peer.accept(signal);
    if (!active || linked) return;
    if (host) connecting();
    else send(answer = reply);
  }
  async function begin() {
    try {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia)
        throw Error(
          "Open this page over HTTPS in a browser that supports microphone access.",
        );
      if (!window.RTCPeerConnection || !window.AudioWorkletNode)
        throw Error("This browser needs WebRTC and AudioWorklet support.");
      ctx = new AudioContext();
      const resume = ctx.resume();
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
        video: false,
      });
      if (!active) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      deadline(
        15,
        "Audio initialization timed out. Check browser permissions and try again.",
      );
      [g] = await Promise.all([
        getModem(),
        resume,
        ctx.audioWorklet.addModule(worklet),
      ]);
      if (!active) return;
      const params = g.getDefaultParameters();

      instance = g.init(params);
      if (instance < 0) throw Error("The audio decoder could not start.");
      source = ctx.createMediaStreamSource(stream);
      input = new AudioWorkletNode(ctx, "pair-input", {
        channelCount: 1,
        channelCountMode: "explicit",
      });
      input.onprocessorerror = () =>
        fail("Microphone processing stopped. Retry on both devices.");
      stream.getAudioTracks()[0].onended = () => {
        if (receiving)
          fail("Microphone disconnected. Check permissions and try again.");
      };
      const feed = toModem(ctx.sampleRate, (data) => {
        if (!active || !receiving) return;
        for (const x of data) peak = Math.max(peak, Math.abs(x));
        let decoded;
        try {
          decoded = g.decode(instance, new Uint8Array(data.buffer));
        } catch (e) {
          error(e);
          return;
        }
        if (!decoded.length) return;
        let code;
        try {
          code = unpack(
            new Uint8Array(decoded.buffer, decoded.byteOffset, decoded.length),
            !host,
          );
        } catch {
          log("Unrecognized packet ignored");
          return;
        }
        if (!host && answer && code !== offer) return;
        received(code).catch(error);
      });
      input.port.onmessage = ({ data }) => {
        if (receiving) feed(data);
      };
      source.connect(input);
      input.connect(ctx.destination);
      log("Microphone ready · " + ctx.sampleRate / 1000 + " kHz");
      peer = connection(host, open, fail);
      if (host) send(offer = await peer.local());
      else listen();
    } catch (e) {
      error(e);
    }
  }
  display(
    "Allow microphone",
    "Both devices listen briefly. Keep this tab visible until pairing finishes.",
  );
  queueMicrotask(() => active && begin());
  return { cancel };
}
