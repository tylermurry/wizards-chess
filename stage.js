import { batchBoard } from "./castle/performance.js";
import { createVR } from "./vr.js";
import { duelPose, beat } from "./direction.js";
import { lens } from "./focus.js";
import { effects, fissures } from "./impact.js";
import {
  shortest,
  smooth,
  tracking,
  actionTime,
  duration,
  scoreDelay,
} from "./camera.js";
import { lettering } from "./lettering.js";
import { splitStatue, sweep, prepareBreak, fall } from "./fracture.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { sculpt, freeze } from "./army.js";
import { fights, pulse, ease, clamp, strike } from "./duels.js";
import { sound, combat } from "./audio.js";
const V = (...args) => new T.Vector3(...args),
  pi = Math.PI,
  rand = Math.random;
const pos = (s) => V(s.charCodeAt(0) - 100.5, 0, 4.5 - s[1]);
const mat = (color, roughness = 0.45, metalness = 0.04, other = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...other });
function marble(dark) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  let ct = c.getContext("2d"),
    pixels = ct.createImageData(512, 512);
  const grid = Float32Array.from({ length: 65536 }, rand);
  function noise(x, y) {
    let i = Math.floor(x),
      j = Math.floor(y),
      a = ease(x - i),
      b = ease(y - j),
      p = (m, n) => grid[(m & 255) + 256 * (n & 255)];
    return (
      (1 - b) * (p(i, j) * (1 - a) + p(i + 1, j) * a) +
      b * (p(i, j + 1) * (1 - a) + p(i + 1, j + 1) * a)
    );
  }
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 512; x++) {
      let n = 0;
      for (let i = 1; i <= 128; i *= 2)
        n += (noise((x * i) / 120, (y * i) / 120) - 0.5) / i ** 0.86;
      let w = Math.abs(Math.sin(x * 0.014 + y * 0.009 + 4 * n)),
        v =
          (dark ? 32 : 226) +
          (dark ? 1 : -1) *
            (n * 26 +
              36 * Math.exp(-w * 8) +
              50 * Math.exp(-w * 89) +
              rand() * 7);
      pixels.data.set([v, v, v, 255], (x + 512 * y) * 4);
    }
  ct.putImageData(pixels, 0, 0);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function stage(host, opt, input, match, roster = null) {
  const r = new T.WebGLRenderer({
      antialias: opt.quality === "High",
      alpha: true,
    }),
    scene = new T.Scene(),
    cam = new T.PerspectiveCamera(27, 1, 0.05, 100),
    ray = new T.Raycaster(),
    floor = new T.Plane(V(0, 1, 0), 0);
  host.append(r.domElement);
  const film = lens(r),
    fx = effects(scene);
  let zoomLevel = 0,
    focusDepth = 3;
  const letters = lettering(host, opt, cam);
  r.domElement.setAttribute(
    "aria-label",
    "Chessboard. Type a move such as e2e4.",
  );
  r.domElement.tabIndex = 0;
  const gl = r.getContext(),
    ext = gl.getExtension("WEBGL_debug_renderer_info"),
    soft =
      ext &&
      /swiftshader|llvmpipe/i.test(
        gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      );
  let low = false,
    slow = false;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.98;
  const white = marble(false),
    black = marble(true),
    gold = mat(0xd5a65d, 0.31, 0.56),
    rim = mat(0x302823, 0.55, 0.36),
    ink = mat(0x080909),
    army = {
      w: mat(0xe5d8bf, 0.58, 0.05, {
        map: white,
        bumpMap: white,
        bumpScale: 0.008,
      }),
      b: mat(0x343740, 0.43, 0.19, { bumpMap: black, bumpScale: 0.014 }),
    },
    trim = { w: gold, b: mat(0xab9172, 0.34, 0.6) };
  function add(geo, m, x, y, z) {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    scene.add(o);
    o.receiveShadow = true;
    return o;
  }
  for (let [sz, y, m] of [
    [8.83, -0.34, rim],
    [8.75, -0.24, gold],
    [8.69, -0.209, ink],
    [8.61, -0.19, rim],
    [8.16, -0.173, gold],
    [8.09, -0.16, ink],
  ])
    add(new RoundedBoxGeometry(sz, 0.3, sz, 2, 0.037), m, 0, y, 0);
  const tile = new RoundedBoxGeometry(0.994, 0.14, 0.994, 1, 0.014);
  const tiles = [
    mat(0xfff5dd, 0.32, 0.08, { map: white, bumpMap: white, bumpScale: 0.003 }),
    mat(0xc2cbd9, 0.27, 0.16, { map: black, bumpMap: black, bumpScale: 0.003 }),
  ];
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 8; i++)
      add(tile, tiles[(i + j) % 2], i - 3.5, -0.071, j - 3.5).rotation.y =
        (Math.floor(rand() * 4) * pi) / 2;
  for (let s of [-1, 1])
    for (let k = 0; k < 2; k++) {
      let edge = add(
        new T.BoxGeometry(8.49, 0.028, 0.021),
        gold,
        k ? s * 4.24 : 0,
        -0.033,
        k ? 0 : s * 4.24,
      );
      edge.rotation.y = (k * pi) / 2;
      for (let i = 0; i < 9; i++) {
        let gem = add(
          new T.OctahedronGeometry(i === 0 || i === 8 ? 0.108 : 0.056),
          gold,
          k ? s * 4.15 : i - 4,
          -0.038,
          k ? i - 4 : s * 4.15,
        );
        gem.scale.y = 0.46;
      }
    }
  const coords = new T.Group();
  scene.add(coords);
  if (
    typeof document.createElement("canvas").getContext("2d").fillText ===
    "function"
  )
    for (let i = 0; i < 8; i++)
      for (let side = 0; side < 4; side++) {
        const tile = document.createElement("canvas");
        tile.width = tile.height = 96;
        const ctx = tile.getContext("2d");
        ctx.fillStyle = "#ffe2a4";
        ctx.font = "bold 78px Georgia";
        ctx.textAlign = "center";
        ctx.fillText(side % 2 ? String(8 - i) : "ABCDEFGH"[i], 48, 76);
        const map = new T.CanvasTexture(tile);
        map.colorSpace = T.SRGBColorSpace;
        const label = new T.Mesh(
          new T.PlaneGeometry(0.188, 0.188),
          new T.MeshBasicMaterial({
            map,
            transparent: true,
            depthWrite: false,
            toneMapped: false,
          }),
        );
        label.position.set(
          side % 2 ? (side === 1 ? -4.15 : 4.15) : i - 3.5,
          -0.032,
          side % 2 ? i - 3.5 : side === 0 ? 4.15 : -4.15,
        );
        label.rotation.x = -pi / 2;
        coords.add(label);
      }
  const sun = new T.DirectionalLight(0xffe3bb, 2.25);
  sun.position.set(-4, 8, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, {
    left: -6.6,
    right: 6.6,
    top: 6.6,
    bottom: -6.6,
    near: 0.1,
    far: 23,
  });
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.00018;
  const back = new T.DirectionalLight(0xc0dcff, 2.28);
  back.position.set(1, 3, -6);
  scene.add(back, sun, new T.HemisphereLight(0xc8dbff, 0xb77843, 1.26));
  for (let x of [-5, 5]) {
    let l = new T.PointLight(0xff8b39, 29, 10);
    l.position.set(x, 2, -1);
    scene.add(l);
  }
  const fill = new T.PointLight(0xffdfaf, 0, 7),
    edgeLight = new T.PointLight(0xc7e2ff, 0, 6);
  scene.add(fill, edgeLight);
  batchBoard(scene);
  const ring = add(
    new T.RingGeometry(0.407, 0.468, 64),
    new T.MeshBasicMaterial({ color: 0xffc448, toneMapped: false }),
    0,
    0.013,
    0,
  );
  ring.rotation.x = -pi / 2;
  ring.visible = false;
  const people = new T.Group(),
    rubble = new T.Group();
  scene.add(people, rubble);
  let units = {},
    angle = 0,
    distance,
    lost = false;
  function overview(a = angle) {
    for (let label of coords.children) label.rotation.z = -a;
    cam.fov = 27;
    cam.position.set(
      Math.sin(a) * distance * 0.525,
      distance * 0.851,
      Math.cos(a) * distance * 0.525,
    );
    cam.lookAt(0, 0.19, 0);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
  const vr = match && createVR(r, scene, pos, match, input, size, people);
  function size() {
    if (vr?.active) return;
    cam.aspect = innerWidth / innerHeight;
    distance = Math.max(20.35, 19.1 / cam.aspect + 2.45);
    low =
      opt.quality === "Low" ||
      (opt.quality === "Auto" && (slow || soft || innerWidth < 700));
    r.setPixelRatio(
      low
        ? Math.min(1.55, 970 / innerWidth)
        : Math.min(
            devicePixelRatio,
            opt.quality === "High" ? 2 : opt.quality === "Low" ? 0.8 : 1.38,
          ),
    );
    r.setSize(innerWidth, innerHeight);
    sun.castShadow = !low;
    sun.shadow.camera.updateProjectionMatrix();
    overview();
    letters.layout(units);
    draw();
  }
  function draw() {
    if (lost || vr?.active || vr?.walking) return;
    if (zoomLevel > 0.015 && !low && r.setRenderTarget)
      film(scene, cam, zoomLevel, focusDepth);
    else r.render(scene, cam);
  }
  window.addEventListener("resize", size);
  r.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
  });
  r.domElement.addEventListener("webglcontextrestored", () => {
    lost = false;
    warmedQuality = undefined;
    size();
    prepareBoard();
  });
  const occlusion = document.createElement("canvas");
  occlusion.width = occlusion.height = 128;
  const ctx = occlusion.getContext("2d"),
    grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "#0009");
  grad.addColorStop(0.43, "#0005");
  grad.addColorStop(1, "#0000");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const aoMat = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(occlusion),
      transparent: true,
      depthWrite: false,
    }),
    aoGeo = new T.PlaneGeometry(0.8, 0.59);
  function unit(type, color, square, hero = false, baseline = false) {
    const onBoard = roster && !baseline && !hero;
    const u = onBoard
      ? roster.piece(type, color)
      : sculpt(type, army[color], trim[color], ink, !hero);
    const ao = new T.Mesh(aoGeo, aoMat);
    ao.rotation.x = -pi / 2;
    ao.position.y = 0.007;
    u.add(ao);
    if (!u.mount)
      for (let side of [-1, 1]) {
        let foot = ao.clone();
        foot.scale.set(0.6, 0.65, 1);
        foot.position.set(side * 0.127, 0.006, 0.026);
        u.add(foot);
      }
    u.position.copy(pos(square));
    u.color = color;
    u.rotation.y = color === "w" ? pi : 0;
    u.home = u.rotation.y;
    if (!hero && !onBoard) freeze(u);
    units[square] = u;
    people.add(u);
    return u;
  }
  let disposeFinale;
  function sync(board, flip) {
    disposeFinale?.();
    disposeFinale = null;
    people.clear();
    if (slow && !low && opt.quality === "Auto") size();
    units = {};
    sweep(rubble);
    ring.visible = false;
    for (let p of board.flat()) if (p) unit(p.type, p.color, p.square);
    angle = flip ? pi : 0;
    overview();
    letters.show(units);
    draw();
    prepareBoard();
  }
  function select(square) {
    ring.visible = !!square;
    if (square) ring.position.copy(pos(square)).y = 0.014;
    draw();
  }
  r.domElement.onclick = (e) => {
    if (vr?.active || vr?.walking) return;
    ray.setFromCamera(
      {
        x: (e.clientX / innerWidth) * 2 - 1,
        y: 1 - (2 * e.clientY) / innerHeight,
      },
      cam,
    );
    let p = ray.ray.intersectPlane(floor, V());
    if (!p) return;
    let x = Math.floor(p.x + 4),
      z = Math.floor(p.z + 4);
    let sq =
      x >= 0 && x < 8 && z >= 0 && z < 8 ? "abcdefgh"[x] + (8 - z) : null;
    if (!sq || !units[sq]) {
      let hit = ray.intersectObjects(people.children, true).find((h) => {
        let o = h.object;
        while (o) {
          if (!o.visible) return false;
          o = o.parent;
        }
        return !h.object.material.transparent;
      });
      if (hit) {
        let obj = hit.object;
        while (obj.parent !== people) obj = obj.parent;
        let other = Object.keys(units).find((k) => units[k] === obj);
        if (!sq || (!ring.visible && Math.abs(p.z - obj.position.z) < 0.87))
          sq = other;
      }
    }
    if (sq) input(sq);
  };
  function schedule(step) {
    if (vr?.active) vr.schedule(step);
    else requestAnimationFrame(step);
  }
  function run(seconds, fn, protectStrike = false) {
    return new Promise((resolve) => {
      let last = performance.now(),
        elapsed = 0,
        frames = 0;
      function step(now) {
        let dt =
          document.hidden && !vr?.active
            ? 0
            : Math.min(0.4, Math.max(0, (now - last) / 1000));
        last = Math.max(last, now);
        // Keep the blade contact and spreading cracks visible even after a dropped frame.
        if (
          protectStrike &&
          actionTime((elapsed + dt) / seconds) >= 0.485 &&
          actionTime(elapsed / seconds) < 0.69
        )
          dt = Math.min(dt, 0.105);
        elapsed += dt;
        fn(clamp(elapsed / seconds), Math.min(0.11, dt));
        draw();
        frames++;
        if (frames === 3 && elapsed > 0.32 && opt.quality === "Auto" && !low)
          slow = true;
        if (elapsed < seconds) schedule(step);
        else {
          if (location.hostname === "127.0.0.1")
            console.info(
              "Animation",
              frames,
              "frames",
              elapsed.toFixed(2),
              "seconds",
              low ? "low" : "high",
            );
          resolve();
        }
      }
      schedule(step);
    });
  }
  function walk(u, t, d) {
    let n = Math.max(2, Math.round(d * 2.2)),
      s = Math.sin(t * pi * n),
      w = Math.sin(pi * t);
    u.spine.position.y = u.rest + Math.abs(s) * 0.026;
    u.spine.rotation.y = 0.15 * s;
    for (let i of [1, -1]) {
      if (!u.mount) {
        u["leg" + i].rotation.x = s * i * 0.47;
        u["calf" + i].rotation.x = Math.max(0, -s * i) * 0.54;
      }
      u["arm" + i].rotation.x = -s * i * 0.26;
    }
    if (u.typeId === "n") {
      u.position.y = w * (d > 1.6 ? 1.1 : 0.04);
      for (let i = 0; i < 4; i++)
        u["hoof" + i].rotation.x = (i % 2 ? 1 : -1) * s * 0.62;
    }
    if (!u.silentSteps && t > 0 && u.step !== Math.floor(t * n)) {
      u.step = Math.floor(t * n);
      if (!u.mount || u.step % 2 === 0)
        sound("step", u.position.x / 5, u.typeId);
    }
  }
  function translucent(original) {
    const ghost = original.clone();
    ghost.onBeforeCompile = original.onBeforeCompile;
    ghost.customProgramCacheKey = original.customProgramCacheKey.bind(original);
    ghost.transparent = true;
    ghost.depthWrite = false;
    return ghost;
  }
  // Submit the lens, fade and impact programs before their first visible
  // frame. Keep one reference per board finish across repeated fades.
  const fades = new Map(),
    defenders = new Map();
  let warmedQuality;
  function prepareBoard() {
    if (!roster?.capture || !r.compile || lost || vr?.active || vr?.walking)
      return;
    const variants = new T.Group();
    const finishes = new Set(
      people.children.map((u) => u.finish).filter(Boolean),
    );
    for (const finish of finishes) {
      if (!fades.has(finish)) fades.set(finish, translucent(finish));
      else if (warmedQuality === low) continue;
      variants.add(new T.Mesh(aoGeo, fades.get(finish)));
      if (!low) variants.add(new T.Mesh(aoGeo, finish));
    }
    // Warm only the skinned finishes that can fight on the next move.
    // Proxies share the real program keys without touching the live rigs.
    const fighters = new T.Group(),
      seen = new Set();
    function anticipate(unit, defending) {
      const finish = unit?.finish;
      if (!finish) return;
      const mesh = new T.SkinnedMesh(aoGeo, finish);
      if (defending) {
        if (!defenders.has(finish)) {
          fissures(mesh);
          defenders.set(finish, mesh.material);
        }
        mesh.material = defenders.get(finish);
      }
      if (seen.has(mesh.material)) return;
      seen.add(mesh.material);
      fighters.add(mesh);
    }
    const game = match?.().game;
    if (game && location.hash !== "#gallery") {
      for (const move of game.moves({ verbose: true })) {
        if (!move.captured) continue;
        anticipate(units[move.from], false);
        anticipate(
          units[move.flags.includes("e") ? move.to[0] + move.from[1] : move.to],
          true,
        );
      }
    }
    if (fighters.children.length) r.compile(fighters, cam, scene);
    if (!variants.children.length && !fighters.children.length) return;
    const compile = () => {
      r.compile(variants, cam, scene);
      if (!low) r.compile(fighters, cam, scene);
    };
    if (low) compile();
    else film.prepare(compile);
    warmedQuality = low;
  }
  function prepareFilm(cinema) {
    if (!r.compile || lost || vr?.active || vr?.walking) return;
    const compile = () => {
      for (const actor of cinema.actors) r.compile(actor, cam, scene);
      r.compile(cinema.frozen, cam, scene);
    };
    compile();
    if (!low) film.prepare(compile);
  }
  function veil(u, value) {
    u.visible = value > 0.005;
    if (!u.visible) return;
    if (value > 0.995) {
      if (u.ghosts) {
        for (let [mesh, original, ghost] of u.ghosts) {
          mesh.material = original;
          ghost.dispose();
        }
        u.ghosts = null;
      }
      return;
    }
    if (!u.ghosts) {
      u.ghosts = [];
      u.traverseVisible((mesh) => {
        if (!mesh.isMesh) return;
        const original = mesh.material,
          ghost = translucent(original);
        mesh.material = ghost;
        u.ghosts.push([mesh, original, ghost]);
      });
    }
    for (let [mesh, original, ghost] of u.ghosts)
      ghost.opacity = original.opacity * value;
  }
  async function move(m) {
    letters.hide();
    ring.visible = false;
    let u = units[m.from],
      a = pos(m.from),
      b = pos(m.to),
      d = a.distanceTo(b),
      target = units[m.flags.includes("e") ? m.to[0] + m.from[1] : m.to];
    u.awaken?.();
    target?.awaken?.();
    if (!target) {
      sound("wake", u.position.x / 6, u.typeId);
      const castle = m.flags.includes("k") || m.flags.includes("q"),
        short = m.to[0] === "g",
        rook = units[(short ? "h" : "a") + m.from[1]];
      if (castle) rook.awaken?.();
      if (roster) {
        const motions = [roster.motion(u, a, b, castle)];
        if (castle) {
          const end = pos((short ? "f" : "d") + m.from[1]);
          motions.push(roster.motion(rook, rook.position.clone(), end, true));
        }
        await run(Math.max(...motions.map((m) => m.seconds)), (t) => {
          for (const motion of motions) motion.sample(t);
        });
        return;
      }
      await run(0.51 + d * 0.178, (t) => {
        let f = ease((t - 0.1) / 0.8);
        u.position.lerpVectors(a, b, f);
        walk(u, f, d);
        let yaw = Math.atan2(b.x - a.x, b.z - a.z) - u.home;
        u.rotation.y =
          u.home +
          Math.atan2(Math.sin(yaw), Math.cos(yaw)) * pulse(t, 0, 0.5, 1);
        if (castle) {
          let h = ease((t - 0.35) / 0.65);
          rook.position.lerpVectors(
            pos((short ? "h" : "a") + m.from[1]),
            pos((short ? "f" : "d") + m.from[1]),
            h,
          );
          rook.position.z +=
            (m.color === "w" ? -0.47 : 0.47) * Math.sin(pi * h);
          walk(rook, h, 3);
        }
      });
      return;
    }
    // Legacy duels and checkmate depend on the original articulated joints.
    if (!low || roster) {
      const swap = (old, square) => {
        people.remove(old);
        const actor = unit(old.typeId, old.color, square, !low, true);
        actor.awaken?.();
        return actor;
      };
      u = swap(u, m.from);
      target = swap(target, m.flags.includes("e") ? m.to[0] + m.from[1] : m.to);
    }

    const reduced = globalThis.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const c = target.position.clone(),
      dir = c.clone().sub(a).normalize(),
      side = V(dir.z, 0, -dir.x),
      yaw = Math.atan2(dir.x, dir.z);
    const [opening, defense, finish, shot] = fights[m.piece + m.captured],
      reach = m.piece === "n" ? 1.01 : 0.89,
      stop = c.clone().addScaledVector(dir, -reach);
    const exchange = m.study || roster?.exchanges?.[m.piece + m.captured];
    const cinema =
      (m.captured === "p" || exchange) && roster?.capture
        ? roster.capture({
            study: m.study,
            exchange,
            scene,
            u,
            target,
            a,
            b,
            c,
            dir,
            marble: army[target.color],
          })
        : null;
    if (cinema) {
      a = cinema.start;
      b = c;
      d = cinema.span;
      u.silentSteps = true;
    } else prepareBreak(target);
    const fracture = cinema ? null : fissures(target);
    const script = fights[m.piece + m.captured];
    const screenSign = side.z * Math.cos(angle) < 0 ? -1 : 1;
    const cues = [
      [0.09, "wake", -0.35, u.typeId],
      [0.29, "swing", -0.35, u.typeId],
      [0.344, "clash", 0, target.typeId],
      [0.386, "swing", 0.4, target.typeId],
      [0.44, "riposte", -0.22, u.typeId],
      [0.463, "swell", 0, u.typeId],
      [0.544, "swing", -0.28, u.typeId],
      [0.592, "crack", 0.18, target.typeId],
      [0.64, "break", 0.26, target.typeId],
    ];
    let cue = 0,
      broken = false;
    function frame(progress, dt, preparing = false) {
      cinema?.reset();
      const t = preparing ? 0.64 : actionTime(progress);
      const { block: hit, counter: retort, kill, wind } = beat(t);
      let f = smooth((t - 0.018) / 0.244),
        end = smooth((t - 0.75) / 0.219);
      u.position
        .lerpVectors(a, stop, f)
        .addScaledVector(
          dir,
          0.085 * hit + 0.151 * kill - 0.137 * retort - 0.078 * wind,
        )
        .lerp(b, end);
      if (t < 0.75)
        u.position.addScaledVector(side, 0.105 * retort - 0.063 * wind);
      if (t < 0.262) walk(u, f, Math.max(0.1, d - reach));
      else if (t < 0.73) {
        u.position.y = 0;
        u.spine.position.y = u.rest;
        if (!u.mount)
          u.leg1.rotation.x =
            u["leg-1"].rotation.x =
            u.calf1.rotation.x =
            u["calf-1"].rotation.x =
              0;
        for (let i = 0; i < 4; i++)
          if (u["hoof" + i]) u["hoof" + i].rotation.x = 0;
      } else if (t > 0.73) walk(u, end, 1);
      u.rotation.y =
        u.home +
        shortest(u.home, yaw) *
          smooth(t / 0.18) *
          (1 - smooth((t - 0.794) / 0.193));
      target.rotation.y =
        target.home + shortest(target.home, yaw + pi) * smooth(t / 0.225);
      target.position
        .copy(c)
        .addScaledVector(side, (defense === "slip" ? 0.235 : 0.065) * retort)
        .addScaledVector(
          dir,
          0.082 * hit - 0.13 * retort + 0.086 * pulse(t, 0.592, 0.64, 0.8),
        );
      const { aim, clash } = duelPose(u, target, t, script, dir, side, c);
      while (cue < cues.length && !preparing && !m.study && t >= cues[cue][0]) {
        const [when, name, x, weapon] = cues[cue++];
        sound(name, x * screenSign, weapon);
      }
      if (!preparing) {
        if (t >= 0.796) {
          u.head.rotation.x = 0;
          u["arm-1"].rotation.z = 0;
          u.spine.rotation.x = u.spine.rotation.z = u.head.rotation.y = 0;
          u.blade.rotation.x = 0.87;
          u.fore1.rotation.x = -0.59;
          u.arm1.rotation.y = u.arm1.rotation.z = 0;
          u["fore-1"].rotation.x = -0.24;
        }
        if (broken)
          fall(
            dt * (0.19 + 0.91 * ease((t - 0.658) / 0.084)),
            ease((t - 0.878) / 0.122),
            rubble,
          );
      }
      if (cinema) {
        cinema.pose(
          t,
          progress * duration,
          { aim, clash, dir, side, f, stop, yaw, end, b },
          preparing,
        );
        if (preparing) return;
      }
      if (!cinema && !broken)
        fracture.update(aim, t < 0.592 ? -1 : ease((t - 0.592) / 0.048) * 1.43);
      if (!cinema && !broken && t >= 0.64) {
        broken = true;
        fracture.dispose();
        splitStatue(target, army[target.color], dir, rubble, aim);
      }
      if (!m.study) fx.frame(t, clash, aim, dir, reduced);
      if (vr?.active || vr?.walking) return;
      const zoom = tracking(cam, {
        victim: target.typeId,
        angle,
        distance,
        attacker: cinema ? { position: cinema.center, typeId: u.typeId } : u,
        point: c,
        dir:
          exchange && m.piece === "n"
            ? dir.clone().applyAxisAngle(V(0, 1, 0), -0.94)
            : dir,
        t,
        shot: +shot,
        reduced,
        tall: cinema
          ? !!exchange || "rn".includes(m.piece)
          : m.piece === "k" || m.captured === "q" || m.piece === "q",
      });
      cinema?.frameCamera(cam, t, zoom);
      zoomLevel = zoom;
      focusDepth = cam.position.distanceTo(
        (cinema?.center ?? u.position).clone().lerp(c, 0.5).setY(0.77),
      );
      host.style?.setProperty("--cinema", zoom.toFixed(3));
      // Fade occluding bystanders on the way in. Keep distant silhouettes on the stage.
      const viewAxis = cam.position.clone().sub(c).setY(0).normalize();
      const tangent = V(viewAxis.z, 0, -viewAxis.x);
      fill.intensity = 4.4 * zoom;
      edgeLight.intensity = 15.5 * zoom;
      fill.position
        .copy(c)
        .addScaledVector(viewAxis, 1.7)
        .addScaledVector(tangent, -0.9);
      fill.position.y = 1.94;
      edgeLight.position
        .copy(c)
        .addScaledVector(viewAxis, -1.25)
        .addScaledVector(tangent, 0.39);
      edgeLight.position.y = 1.68;
      for (const other of people.children)
        if (other !== u && other !== target) {
          const offset = other.position
            .clone()
            .sub(c)
            .addScaledVector(dir, 0.45);
          const near =
            ease((offset.dot(viewAxis) - 0.18) / 0.38) *
            (1 - ease((Math.abs(offset.dot(tangent)) - 1.15) / 0.85));
          const fade = Math.max(near, low && offset.length() > 4 ? 1 : 0);
          const opacity = 1 - smooth((zoom - 0.25) / 0.71) * fade;
          veil(other, opacity);
        }
    }
    // Prepare the exact release pose before starting the score clock.
    if (m.study) {
      const length = cinema.release + 0.45;
      host.classList?.add("combat");
      await run(
        length,
        (progress, dt) =>
          frame(Math.min(cinema.release, progress * length) / duration, dt),
        true,
      );
    } else {
      if (cinema) {
        frame(cinema.release / duration, 0, true);
        prepareFilm(cinema);
      }
      combat(true, u.typeId, scoreDelay);
      host.classList?.add("combat");
      await run(duration, frame, true);
    }
    cinema?.dispose();
    cam.zoom = 1;
    zoomLevel = 0;
    host.classList?.remove("combat");
    fx.clear();
    overview();
    combat(false);
    sweep(rubble);
  }
  async function defeat(color) {
    letters.hide();
    if (roster?.finale) {
      disposeFinale = await roster.finale({
        low,
        color,
        units,
        cam,
        scene,
        run,
        army,
        veil,
        fill,
        edgeLight,
        overview,
        draw,
        free: () => vr?.active || vr?.walking,
      });
      return;
    }
    if (roster) {
      for (const [square, old] of Object.entries(units)) {
        if (old.color !== color) continue;
        people.remove(old);
        unit(old.typeId, color, square, false, true);
      }
    }
    let defeated = people.children.filter((u) => u.color === color),
      king = defeated.find((u) => u.typeId === "k");
    combat(true, "k");
    king.awaken?.();
    await run(3.65, (t, dt) => {
      let k = ease(t / 0.32);
      king.spine.rotation.x = 0.76 * k;
      king.spine.position.y = king.rest - 0.25 * k;
      king.leg1.rotation.x = -1.2 * k;
      king.blade.rotation.x = 1.99 * k;
      for (let u of defeated)
        if (
          u.visible &&
          t > 0.39 + king.position.distanceTo(u.position) * 0.036
        ) {
          splitStatue(u, army[u.color], V(), rubble);
          sound("break", u.position.x / 5);
        }
      fall(dt, ease((t - 0.83) / 0.17), rubble);
    });
    combat(false);
    sound("end");
    sweep(rubble);
    draw();
  }
  size();
  return {
    vr,
    hasCaptures: !!roster?.capture,
    units: () => units,
    rubble,
    cam,
    size,
    labels: () => letters.layout(units),
    sync,
    select,
    move,
    defeat,
    flip: async () => {
      letters.hide();
      let a = angle;
      await run(0.84, (t) => overview(a + pi * ease(t)));
      angle = a ? 0 : pi;
      overview();
      letters.show(units);
      draw();
    },
  };
}
