import { Chess } from "chess.js";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { build } from "esbuild";
import { fights } from "./duels.js";
// Exercise the real transforms, timing, mesh generation and disposal without GPU.
let source = readFileSync("stage.js", "utf8").replace(
  "new T.WebGLRenderer",
  "new globalThis.Mock",
);
let out = await build({
  stdin: { contents: source, resolveDir: process.cwd() },
  bundle: true,
  write: false,
  format: "esm",
});
let { stage } = await import(
  "data:text/javascript;base64," +
    Buffer.from(out.outputFiles[0].contents).toString("base64")
);
let now = 0,
  frames = 0;
Object.assign(globalThis, {
  innerWidth: 1280,
  innerHeight: 800,
  devicePixelRatio: 1,
  window: { addEventListener() {} },
  document: {
    hidden: false,
    createElement: () => ({
      getContext: () => ({
        createImageData: () => ({ data: new Uint8ClampedArray(512 ** 2 * 4) }),
        putImageData() {},
        createRadialGradient: () => ({ addColorStop() {} }),
        fillRect() {},
      }),
    }),
  },
  performance: { now: () => now },
  location: { hostname: "test" },
  requestAnimationFrame: (f) => queueMicrotask(() => f((now += 50))),
  Mock: class {
    domElement = { setAttribute() {}, addEventListener() {} };
    shadowMap = {};
    getContext() {
      return { getExtension: () => null };
    }
    setPixelRatio() {}
    setSize() {}
    render(scene, camera) {
      frames++;
      assert(camera.position.toArray().every(Number.isFinite));
      assert(camera.quaternion.toArray().every(Number.isFinite));
    }
  },
});
const v = stage({ append() {} }, { quality: "Low" }, () => {});
assert.equal(Object.keys(fights).length, 30);
assert.equal(new Set(Object.values(fights).map(String)).size, 30);
for (let [pair] of Object.entries(fights))
  for (let color of ["w", "b"])
    for (let [from, to] of [
      ["c3", "d4"],
      ["b7", "a8"],
      ["d4", "e5"],
    ]) {
      let board =
        from === "d4" ? new Chess().board().flat().filter(Boolean) : [];
      board.push(
        { type: pair[0], color, square: from },
        { type: pair[1], color: color === "w" ? "b" : "w", square: to },
      );
      v.sync(board, color === "b");
      let t = now;
      await v.move({ from, to, piece: pair[0], captured: pair[1], flags: "c" });
      assert(now - t >= 7850 && now - t <= 8000);
      assert.equal(v.rubble.children.length, 0);
      assert(!v.units()[to].visible);
      assert(
        v.units()[from].position.distanceTo(v.units()[to].position) < 0.001,
      );
      assert.equal(v.cam.fov, 27);
    }
const g = new Chess();
async function play(san) {
  v.sync(g.board(), false);
  let m = g.move(san);
  await v.move(m);
  v.sync(g.board(), false);
  assert.equal(v.units()[m.to].typeId, g.get(m.to).type);
  return m;
}
for (let m of ["e4", "a6", "e5", "d5", "exd6"]) await play(m);
assert(!v.units().d5);
g.load("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
await play("O-O");
await play("O-O-O");
assert(v.units().f1 && v.units().d8);
for (let p of "qrbn") {
  g.load("1r5k/P7/8/8/8/8/8/7K w - - 0 1");
  await play({ from: "a7", to: "b8", promotion: p });
  assert.equal(v.units().b8.typeId, p);
}
g.load("4r2k/8/8/8/8/8/4R3/4K3 w - - 0 1");
assert.throws(() => g.move("Ra2"));
g.load("4kr2/8/8/8/8/8/8/4K2R w K - 0 1");
assert.throws(() => g.move("O-O"));
g.load("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1");
assert(g.isStalemate());
g.load("7k/8/6K1/8/8/8/8/8 b - - 0 1");
assert(g.isInsufficientMaterial());
g.load("7k/8/6K1/8/8/8/8/R7 b - - 100 55");
assert(g.isDrawByFiftyMoves());
g.reset();
for (let m of "Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8".split(" ")) g.move(m);
assert(g.isThreefoldRepetition());
g.reset();
for (let m of ["f3", "e5", "g4", "Qh4#"]) await play(m);
assert(g.isCheckmate());
await v.defeat("w");
assert(!v.units().e1.visible);
assert(v.units().e8.visible);
g.reset();
v.sync(g.board(), false);
assert.equal(Object.keys(v.units()).length, 32);
await v.flip();
assert(v.cam.position.z < 0);
console.log(
  "180 staged duels, rules, special moves, surrender, reset and rotation passed.",
  frames,
  "simulated frames",
);

// Test both sides of every camera move, especially the opening and closing frames.
const { tracking, actionTime, duration, scoreDelay } =
  await import("./camera.js");
assert(Math.abs(actionTime(2.55 / duration) - 0.263) < 1e-7);
assert(Math.abs(actionTime(1 - 2.65 / duration) - 0.723) < 1e-7);
for (const t of [0.344, 0.44, 0.592, 0.64])
  assert(Math.abs(actionTime((scoreDelay + t * 5.85) / duration) - t) < 1e-7);
const { checkCue } = await import("./audio.js");
const checkGame = new Chess();
for (const move of [
  "e4",
  "d5",
  "Bb5+",
  "c6",
  "d3",
  "Qa5+",
  "Nc3",
  "Qxc3+",
  "bxc3",
]) {
  checkGame.move(move);
  assert.equal(checkCue(checkGame), move.endsWith("+"));
}
checkGame.reset();
for (const move of ["f3", "e5", "g4", "Qh4#"]) {
  checkGame.move(move);
  assert.equal(checkCue(checkGame), false);
}

const T = await import("three");
for (let shot = 1; shot <= 5; shot++)
  for (let angle of [0, Math.PI])
    for (let aspect of [0.46, 1.5])
      for (let reduced of [true, false])
        for (let i = 0; i < 8; i++) {
          const distance = Math.max(20.35, 19.1 / aspect + 2.45);
          const camera = new T.PerspectiveCamera(27, aspect, 0.05, 100);
          const home = new T.Vector3(
            Math.sin(angle) * distance * 0.525,
            distance * 0.851,
            Math.cos(angle) * distance * 0.525,
          );
          const point = new T.Vector3(3.5, 0, -3.5),
            dir = new T.Vector3(
              Math.sin((i * Math.PI) / 4),
              0,
              Math.cos((i * Math.PI) / 4),
            );
          const attacker = { position: point.clone().sub(dir) };
          let prev, lastPosition, lastFov;
          for (let j = 0; j <= 340; j++) {
            const t = actionTime(j / 340);
            tracking(camera, {
              angle,
              distance,
              attacker,
              point,
              dir,
              t,
              shot,
              victim: "q",
              reduced,
              tall: true,
            });
            if (j === 0 || j === 340) {
              assert(camera.position.distanceTo(home) < 1e-6);
              assert(Math.abs(camera.fov - 27) < 1e-5);
            }
            if (prev) {
              assert(lastPosition.distanceTo(camera.position) < 1.6);
              assert(Math.abs(lastFov - camera.fov) < 0.25);
              assert(Number.isFinite(prev.angleTo(camera.quaternion)));

              assert(
                prev.angleTo(camera.quaternion) < 0.055,
                JSON.stringify({
                  angle,
                  i,
                  shot,
                  t,
                  aspect,
                  delta: prev.angleTo(camera.quaternion),
                }),
              );
              if (j === 1 || j === 340)
                assert(prev.angleTo(camera.quaternion) < 0.001);
            }
            if (t >= 0.55 && t <= 0.71) {
              assert(lastPosition.distanceTo(camera.position) < 0.18);
              assert(Math.abs(lastFov - camera.fov) < 0.25);
              assert(prev.angleTo(camera.quaternion) < 0.045);
            }
            lastPosition = camera.position.clone();
            lastFov = camera.fov;
            prev = camera.quaternion.clone();
          }
        }
console.log(
  "320 camera routes passed uninterrupted camera motion and exact return checks",
);

// Verify that the original posed skin (including weapons and trim) survives
// partitioning. The only new surface should be the interior of a cut.
const { sculpt } = await import("./army.js");
const { splitStatue, fall, sweep } = await import("./fracture.js");
function areas(root) {
  const result = new Map(),
    tri = new T.Triangle();
  root.updateMatrixWorld(true);
  root.traverseVisible((m) => {
    if (!m.isMesh) return;
    const g = m.geometry,
      idx = g.index,
      p = g.attributes.position;
    let a = 0;
    for (let i = 0; i < (idx?.count ?? p.count); i += 3) {
      for (const [k, pt] of [tri.a, tri.b, tri.c].entries())
        pt.fromBufferAttribute(p, idx ? idx.getX(i + k) : i + k).applyMatrix4(
          m.matrixWorld,
        );
      a += tri.getArea();
    }
    result.set(m.material, (result.get(m.material) || 0) + a);
  });
  return result;
}
for (const type of "prnbqk")
  for (const low of [false, true]) {
    const mat = new T.MeshStandardMaterial(),
      core = mat.clone();
    const u = sculpt(type, mat, mat.clone(), mat, low);
    u.rotation.y = 1.83;
    u.position.set(2.5, 0, -1.5);
    u.spine.rotation.x = 0.19;
    u.arm1.rotation.z = 0.7;
    const before = areas(u),
      pieces = new T.Group();
    splitStatue(
      u,
      core,
      new T.Vector3(1, 0, 0),
      pieces,
      u.position.clone().setY(0.75),
    );
    const after = areas(pieces);
    assert(after.get(core) > 0);
    for (const [m, a] of before)
      assert(Math.abs(after.get(m) - a) < 0.00001, type + " surface mismatch");
    assert(pieces.children.some((m) => m.name === "blade"));
    assert(pieces.children.some((m) => m.name === "head"));
    if (type === "n") assert(pieces.children.some((m) => m.name === "mount"));
    if (type === "q") assert(pieces.children.some((m) => m.name === "diadem"));
    for (let i = 0; i < 8; i++) fall(0.015, 0, pieces);
    assert(
      pieces.children.some((m) => m.delay > 0) &&
        pieces.children.some((m) => m.delay <= 0),
    );
    for (let i = 0; i < 75; i++) fall(0.015, 0, pieces);
    for (const m of pieces.children)
      assert(m.position.y >= 0 && Number.isFinite(m.position.y));
    sweep(pieces);
  }
console.log(
  "All 12 sculpture variants preserve their original surface area by material and fall in stages.",
);

// XR coordinates use local-floor metres. Check both player orientations
// without assuming the headset starts at the tracking origin.
{
  const { Group, Vector3 } = await import("three");
  const { place, spawn } = await import("./vr.js");
  const { mapCell } = await import("./wrist.js");
  const game = new Chess();
  for (const black of [false, true]) {
    assert.equal(spawn(game, black), black ? "e6" : "e3");
    for (let i = 0; i < 64; i++) {
      const file = i % 8, row = Math.floor(i / 8);
      const expected = "abcdefgh"[black ? 7 - file : file] + (black ? row + 1 : 8 - row);
      assert.equal(mapCell(60 + file * 56, 116 + row * 56, black), expected);
    }
    const rig = new Group(), head = new Vector3(.27, 1.7, -.23);
    const anchor = new Vector3(.5, 0, black ? -1.5 : 1.5);
    place(rig, head, .43, black, false, anchor, head.y);
    assert(rig.localToWorld(head.clone()).distanceTo(new Vector3(0, 9, black ? -5.55 : 5.55)) < 1e-8);
    place(rig, head, .43, black, true, anchor, head.y);
    const start = rig.localToWorld(head.clone());
    assert(start.distanceTo(anchor.clone().setY(.94)) < 1e-8);
    const step = rig.localToWorld(head.clone().add(new Vector3(1, 0, 0)));
    assert(Math.abs(step.distanceTo(start) - .94 / head.y) < 1e-8);
    assert(rig.localToWorld(head.clone().setY(1)).y < start.y);
  }
  game.move("e3");
  assert.equal(spawn(game, false), "d3");
  assert.equal(mapCell(20, 220, false), null);
  console.log("XR overview, floor tracking, spawn and wrist coordinates passed");
}

{
  const { PerspectiveCamera } = await import("three");
  const { walk } = await import("./desktop.js");
  const camera = new PerspectiveCamera();
  camera.position.y = 0.94;
  const start = camera.position.clone();
  const move = (...codes) => walk(camera, new Set(codes), 0.05);
  move("KeyW");
  assert(camera.position.z < 0);
  const stride = camera.position.distanceTo(start);
  move("KeyS");
  move("KeyA");
  assert(camera.position.x < 0);
  move("KeyD");
  assert(camera.position.equals(start));
  move("KeyW", "KeyD");
  assert(Math.abs(camera.position.distanceTo(start) - stride) < 1e-8);
  camera.position.copy(start);
  camera.rotation.set(-1, Math.PI / 2, 0, "YXZ");
  move("KeyW");
  assert(Math.abs(camera.position.x + stride) < 1e-8);
  for (let i = 0; i < 200; i++) move("KeyW", "KeyA");
  assert(Math.max(Math.abs(camera.position.x), Math.abs(camera.position.z)) < 4);
  assert.equal(camera.position.y, start.y);
  console.log("Desktop WASD, diagonal speed, heading, board limits and height passed");
}
