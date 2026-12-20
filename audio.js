let ctx,
  music,
  fx,
  master,
  noise,
  room,
  tick = 0;
export let fight = false;
export function mix(o) {
  if (!ctx) return;
  music.gain.value = o.music / 100;
  fx.gain.value = o.effects / 100;
  master.gain.value = o.mute ? 0 : 0.72;
}
export function unlock(o) {
  if (ctx) {
    ctx.resume();
    return;
  }
  if (!window.AudioContext) return;
  ctx = new AudioContext();
  music = ctx.createGain();
  fx = ctx.createGain();
  master = ctx.createGain();
  const limit = ctx.createDynamicsCompressor();
  master.connect(limit).connect(ctx.destination);
  music.connect(master);
  fx.connect(master);
  function random(len, d) {
    let b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate),
      samples = b.getChannelData(0);
    for (let i = 0; i < samples.length; i++)
      samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** d;
    return b;
  }
  noise = random(2, 0);
  room = ctx.createConvolver();
  room.buffer = random(3, 3.4);
  const wet = ctx.createGain();
  wet.gain.value = 0.28;
  room.connect(wet).connect(master);
  music.connect(room);
  fx.connect(room);
  mix(o);
  score();
  setInterval(score, 700);
}
function note(
  f,
  d,
  v,
  bus,
  delay = 0,
  attack = 0.008,
  kind = "sine",
  end = f,
  pan = 0,
) {
  let t = ctx.currentTime + delay,
    g = ctx.createGain(),
    n = kind === "noise" ? ctx.createBufferSource() : ctx.createOscillator(),
    filter = ctx.createBiquadFilter(),
    p = ctx.createStereoPanner();
  p.pan.value = pan;
  if (kind === "noise") {
    n.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = f;
  } else {
    n.type = kind;
    n.frequency.setValueAtTime(f, t);
    n.frequency.exponentialRampToValueAtTime(end, t + d);
    filter.frequency.value = 830;
  }
  g.gain.setValueAtTime(0.00001, t);
  g.gain.exponentialRampToValueAtTime(v, t + attack);
  g.gain.exponentialRampToValueAtTime(0.00001, t + d);
  n.connect(filter).connect(g).connect(p).connect(bus);
  n.start(t);
  n.stop(t + d);
}
function score() {
  if (ctx.state === "suspended") return;
  const root = [73.42, 58.27, 65.41, 55][Math.floor(tick / 8) % 4];
  if (tick % 8 === 0)
    for (let r of [1, 1.005, 1.5, 2, 3])
      note(root * r, 9, 0.093, music, 0, 2, "triangle");
  if (tick % 4 === 2)
    note(
      [293.66, 349.23, 329.63, 220, 261.63, 196, 220, 277.18][
        Math.floor(tick / 4) % 8
      ],
      4,
      0.074,
      music,
      0,
      0.39,
    );
  if (fight) {
    for (let i = 0; i < 3; i++)
      note(
        root * (i === 1 ? 3 : 2),
        0.52,
        0.149,
        music,
        i * 0.175,
        0.05,
        "sawtooth",
      );
    note(112, 0.67, 0.39, music, 0, 0.01, "sine", 43);
  }
  note(2300, 0.17, 0.026, fx, Math.random() * 0.6, 0.01, "noise");
  tick++;
}
export function combat(v) {
  fight = v;
}
export function sound(type, pan = 0) {
  if (!ctx) return;
  let tone = (f, d, v, kind = "sine", end = f, delay = 0, a = 0.005) =>
    note(f, d, v, fx, delay, a, kind, end, pan);
  if (type === "select" || type === "error") {
    tone(type === "select" ? 440 : 96, 0.36, 0.15, "triangle");
    tone(830, 0.12, 0.14, "noise");
    return;
  }
  if (type === "swing") {
    tone(630, 0.45, 0.83, "noise", 0, 0, 0.17);
    return;
  }
  if (type === "clash") {
    for (let f of [523, 782, 1461, 2207]) tone(f, 1.4, 0.087);
    tone(2300, 0.5, 0.82, "noise");
    return;
  }
  if (type === "end") {
    for (let i = 0; i < 4; i++)
      tone(
        [146.83, 220, 293.66, 349.23][i],
        4,
        0.21,
        "triangle",
        undefined,
        i * 0.24,
        0.15,
      );
    return;
  }
  const big = type === "break",
    v = big ? 1 : 0.46;
  tone(big ? 152 : 118, big ? 1.7 : 0.43, v, "sine", 38);
  tone(310, big ? 1.8 : 0.4, v, "noise");
  tone(1300, 0.25, v * 0.54, "noise");
  for (let i = 0; i < (big ? 34 : 5); i++)
    tone(
      440 + Math.random() * 3000,
      0.15 + Math.random() * 0.25,
      v * 0.25,
      "noise",
      0,
      Math.random() ** 2 * (big ? 1.2 : 0.13),
    );
}
