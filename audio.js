// All audio runs on the Web Audio clock. Screen events trigger the martial accents.
const clips =
  "check select error step0 step1 step2 chain grind blade haft maul hammer shield parry depth rupture crack scree gallop breath siege0 siege1 siege2 crown embers hearth flare vault".split(
    " ",
  );
const bank = new Map();
let ctx,
  ready,
  music,
  fx,
  master,
  bed,
  accent,
  count = 0,
  lastBreak = -10;
const random = () => 0.93 + Math.random() * 0.14;
function fade(node, value, duration = 0.018) {
  const t = ctx.currentTime;
  node.gain.cancelScheduledValues(t);
  node.gain.setTargetAtTime(value, t, duration);
}
export function mix(o) {
  if (!ctx) return;
  fade(music, o.music / 100);
  fade(fx, o.effects / 100);
  fade(master, o.mute ? 0 : 0.87);
}
function play(name, bus, volume, pan = 0, rate = 1, delay = 0, loop = false) {
  if (!ctx || !bank.has(name)) return;
  const src = ctx.createBufferSource(),
    amp = ctx.createGain(),
    p = ctx.createStereoPanner();
  src.buffer = bank.get(name);
  src.loop = loop;
  src.playbackRate.value = rate;
  p.pan.value = Math.max(-1, Math.min(1, pan));
  amp.gain.value = volume;
  src.connect(amp).connect(p).connect(bus);
  src.start(ctx.currentTime + delay);
  return { amp, src };
}
export function unlock(o) {
  if (ctx) {
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return;
  }
  if (!window.AudioContext) return;
  try {
    ctx = new AudioContext({ latencyHint: "interactive" });
  } catch {
    return;
  }
  music = ctx.createGain();
  fx = ctx.createGain();
  bed = ctx.createGain();
  master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  Object.assign(limiter.threshold, { value: -8 });
  limiter.knee.value = 8;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.19;
  bed.connect(music);
  music.connect(master);
  fx.connect(master);
  master.connect(limiter).connect(ctx.destination);
  mix(o);
  ctx.resume().catch(() => {});
  document.addEventListener("visibilitychange", () => {
    (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
  });
  ready = Promise.allSettled(
    clips.map(async (name) => {
      const response = await fetch("sound/" + name + ".mp3", {
        signal: globalThis.AbortSignal?.timeout?.(14000),
      });
      if (!response.ok) throw Error(name);
      const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
      bank.set(name, buffer);
      if (name === "vault") play(name, bed, 0.68, 0, 1, 0, true);
      if (name === "embers" || name === "hearth") {
        const loop = play(name, fx, 0, 0, 1, 0, true);
        fade(loop.amp, name === "embers" ? 0.21 : 0.16, 0.48);
      }
    }),
  ).then((results) => {
    if (location.hostname === "127.0.0.1")
      console.info("Sound library", bank.size, "of", clips.length, "decoded");
    for (let r of results)
      if (r.status === "rejected") console.warn("Audio unavailable", r.reason);
  });
}
export function preload() {
  return ready || Promise.resolve();
}
function stopAccent() {
  if (!accent) return;
  fade(accent.amp, 0, 0.13);
  accent.src.stop(ctx.currentTime + 0.72);
  accent = null;
}
export function combat(on, type = "k", delay = 0) {
  if (!ctx) return;
  fade(bed, on ? 0.1 : 1, on ? 0.12 + delay * 0.35 : 0.51);
  stopAccent();
  if (on) {
    accent = play(
      "siege" + { p: 0, k: 0, n: 1, r: 1, q: 2, b: 2 }[type],
      music,
      1.14,
      0,
      1,
      delay,
    );
    play("depth", fx, 0.6, 0, 0.88);
    play("grind", fx, 0.65, 0, random());
  }
}
export function checkCue(game) {
  if (!game.inCheck() || game.isGameOver()) return false;
  sound("check");
  return true;
}
export function sound(type, pan = 0, unit = "p") {
  if (!ctx) return;
  const hit = (n, l = 1, r = random(), d = 0, p = pan) =>
    play(n, fx, l, p, r, d);
  const steel =
    unit === "r" ? "maul" : unit === "p" || unit === "b" ? "haft" : "blade";
  switch (type) {
    case "check": {
      if (location.hostname === "127.0.0.1")
        console.info(
          "Check warning",
          bank.has("check") ? "loaded" : "fallback",
        );
      if (bank.has("check")) hit("check", 1.12, 1);
      else
        for (const [v, d] of [
          [293.66, 0],
          [466.16, 0.238],
        ]) {
          let n = ctx.createOscillator(),
            env = ctx.createGain();
          n.frequency.value = v;
          let t = ctx.currentTime + d;
          env.gain.setValueAtTime(0.23, t);
          env.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
          n.connect(env).connect(fx);
          n.start(t);
          n.stop(t + 1.5);
        }
      fade(bed, 0.21, 0.035);
      bed.gain.setTargetAtTime(1, ctx.currentTime + 1.2, 0.37);
      break;
    }
    case "step":
      hit(
        unit === "n" ? "gallop" : "step" + (count++ % 3),
        unit === "n" ? 0.58 : 0.69,
        random() * (unit === "r" ? 0.76 : 1),
      );
      break;
    case "select":
      hit(type, 0.49);
      break;
    case "error":
      hit(type, 0.62);
      break;
    case "wake":
      hit("chain", 0.39);
      hit("grind", 0.27, 1.44);
      break;
    case "swing":
      hit(steel, 0.81, unit === "r" ? 0.93 : 1.04);
      break;
    case "oathTap":
      hit("parry", 0.52, 1.18);
      break;
    case "oathCrack":
      hit("crack", 0.73, 0.86);
      hit("depth", 0.32, 0.92);
      break;
    case "oathBreak":
      hit("rupture", 0.63, 0.88);
      hit("scree", 0.42, 0.91, 0.46);
      break;
    case "oathStone":
      hit("crack", 0.22, unit === "r" ? 0.78 : 1.03);
      hit("scree", 0.19, unit === "n" ? 0.82 : 1.1, 0.44);
      break;
    case "clash":
      hit(unit === "r" ? "hammer" : unit === "p" ? "shield" : "parry", 1.04);
      hit("chain", 0.42, 1.25, 0.062, -pan);
      break;
    case "riposte":
      hit("parry", 0.66, 1.22);
      hit("step2", 0.46, 0.84, 0.045);
      break;
    case "swell":
      hit("breath", 0.71, 1);
      break;
    case "crack":
      hit("crack", 0.95);
      hit("hammer", 0.72, 0.8);
      break;
    case "break": {
      const mass = ctx.currentTime - lastBreak < 0.28;
      lastBreak = ctx.currentTime;
      if (!mass) {
        hit("depth", 0.38, 0.93);
        hit("flare", 0.16, random(), 0.015);
        hit("rupture", 0.71, unit === "r" ? 0.81 : random());
        hit("hammer", 0.43, 0.71, 0.49, pan);
        hit("scree", 0.89, random(), 0.42, -pan * 0.6);
      } else hit("crack", 0.29, random());
      break;
    }
    case "end":
      play("crown", music, 1);
      fade(bed, 0.15);
      bed.gain.setTargetAtTime(1, ctx.currentTime + 7, 1);
      break;
  }
}
