import {
  ids as bishopIDs,
  finishes,
} from "../solstice-export-r01/bundle/prelate.js";
import { start } from "../sun-guard-r02/proof.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const $ = (s) => document.querySelector(s);
async function review() {
  const [
    { scene, r, people, materials, ids, hall, unit, sync, pose },
    pawn,
    bishop,
    bishopMats,
  ] = await Promise.all([
    start(),
    new GLTFLoader().loadAsync("motion.glb"),
    new GLTFLoader().loadAsync("cinematic.glb"),
    finishes(),
  ]);
  function prepareSkin({ scene: model }, ids) {
    const parts = [];
    model.traverse((o) => {
      if (o.isSkinnedMesh) parts.push(o);
    });
    const skin = parts[0];
    // One skinned draw per finish. Retain both UV maps and baked occlusion.
    skin.geometry = mergeGeometries(
      parts.map((o) => {
        const geo = o.geometry,
          c = geo.attributes.color,
          id = ids.indexOf(o.material.name);
        if (id < 0) throw Error(o.material.name);
        const d = new Float32Array(c.count * 3);
        for (let i = 0; i < c.count; i++)
          d.set([id, c.getX(i), c.getY(i)], 3 * i);
        geo.setAttribute("detail", new T.BufferAttribute(d, 3));
        geo.setAttribute("sideUV", geo.attributes.uv1 || geo.attributes.uv);
        geo.deleteAttribute("uv1");
        geo.deleteAttribute("color");
        return geo;
      }),
    );
    parts.slice(1).forEach((o) => o.removeFromParent());
    skin.castShadow = skin.receiveShadow = true;
    skin.frustumCulled = false;
    return { model, skin };
  }
  const models = [prepareSkin(bishop, bishopIDs), prepareSkin(pawn, ids)];
  const contact = people.children[0].children.find(
    (o) => o.isMesh && o.material.transparent,
  );
  const actors = models.map(({ model: actor, skin }, i) => {
    scene.add(actor);
    actor.traverse((o) => {
      if (o.isSkinnedMesh) o.material = i ? materials[1] : bishopMats[0];
    });
    const feet = skin.skeleton.bones
      .filter((b) => b.name.startsWith("Foot"))
      .map((b) => {
        const shadow = contact.clone();
        shadow.material = contact.material.clone();
        if (i) shadow.scale.setScalar(0.56);
        else shadow.scale.set(0.23, 0.62, 1);
        actor.add(shadow);
        return { bone: actor.getObjectByName(b.name), shadow };
      });
    return { actor, feet, skin };
  });
  sync([], false);
  const armies = [
    ["w", "c3", "b", "d4"],
    ["b", "f6", "w", "e5"],
  ].map(([a, x, b, y]) => [unit("b", a, x, true), unit("p", b, y, true)]);
  const origins = armies.map((pair) => pair.map((u) => u.position.clone()));
  const rest = [];
  for (const u of armies.flat())
    u.traverse((o) => {
      if (o.isGroup) rest.push([o, o.position.clone(), o.rotation.clone()]);
    });
  const rigs = [bishopRig(actors[0].actor), pawnRig(actors[1].actor)];
  const camera = new T.PerspectiveCamera(31, 1, 0.01, 110);
  const controls = new OrbitControls(camera, r.domElement);
  controls.minDistance = 1.6;
  controls.maxDistance = 6;
  controls.maxPolarAngle = 1.65;
  const slider = $("input"),
    play = $("#play"),
    view = $("#view"),
    swap = $("#swap");
  const limit = scoreDelay + 0.639 * 5.85;
  slider.max = limit;
  let reversed = false,
    playing = false,
    time = 0,
    last = performance.now(),
    recording = false;
  let focusPoint = V();
  function fit() {
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    camera.aspect = w / h;
    const dist =
      Math.max(stroke ? 3.2 : 3.68, ((stroke ? 3.25 : 4.1) * h) / w) *
      (recording ? 1 : 1.14);
    camera.zoom = Math.min(1, controls.maxDistance / dist);
    camera.position
      .set(reversed ? 1 : -1, 0.19, reversed ? 0.64 : -0.64)
      .normalize()
      .multiplyScalar(dist);
    focusPoint
      .copy(origins[+reversed][0])
      .lerp(origins[+reversed][1], 0.5)
      .setY(0.81);
    controls.target.copy(focusPoint);
    camera.position.add(controls.target);
    camera.updateProjectionMatrix();
    if (view.selectedIndex === 3)
      camera.position
        .copy(controls.target)
        .add(
          new T.Vector3(reversed ? -0.56 : 0.56, 3.1, reversed ? -0.56 : 0.56),
        );
    controls.update();
    $(".labels").style.display = split ? "flex" : "none";
  }
  function draw(s) {
    time = s;
    const t = actionTime(s / duration);
    for (const [o, p, q] of rest) {
      o.position.copy(p);
      o.rotation.copy(q);
    }
    const i = 0,
      j = 1,
      original = armies[+reversed],
      starts = origins[+reversed];
    armies.forEach((pair, n) =>
      pair.forEach((u) => (u.visible = n === +reversed)),
    );
    actors[0].skin.material = bishopMats[+reversed];
    actors[1].skin.material = materials[1 - Number(reversed)];
    const info = pose(original[i], original[j], t, starts[i], starts[j]);
    // Follow the shared approach without resetting the viewer's orbit.
    const focus = starts[0]
      .clone()
      .lerp(starts[1], 0.5 + 0.14 * info.f)
      .setY(0.81);
    const change = focus.clone().sub(focusPoint);
    camera.position.add(change);
    controls.target.add(change);
    focusPoint.copy(focus);
    const metrics = [];
    for (const k of [0, 1]) {
      const { actor, feet } = actors[k];
      const u = original[k];
      u.updateMatrixWorld(true);
      metrics[k] = rigs[k](u, t, info, starts[k]);
      if (k === 0) info.staff = metrics[0];
      actor.updateMatrixWorld(true);
      for (const { bone, shadow } of feet) {
        const p = actor.worldToLocal(bone.getWorldPosition(shadow.position));
        shadow.material.opacity =
          contact.material.opacity *
          T.MathUtils.clamp(1 - (p.y - 0.09) * 12, 0.08, 1);
        p.y = 0.004;
        p.z += 0.03;
      }
    }
    hall.tick(s * 1000, camera);
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    r.setScissorTest(true);
    for (const modern of split ? [false, true] : [view.selectedIndex !== 2]) {
      people.visible = !modern;
      for (const { actor } of actors) actor.visible = modern;
      const x = split && !vertical && modern ? w : 0,
        y = vertical && !modern ? h : 0;
      r.setViewport(x, y, w, h);
      r.setScissor(x, y, w, h);
      r.shadowMap.needsUpdate = true;
      r.render(scene, camera);
    }
    r.setScissorTest(false);
    slider.value = time;
    play.textContent = playing ? "Pause" : time >= limit ? "Replay" : "Play";
    $("output").textContent = time.toFixed(2) + " / " + limit.toFixed(2);
    return { t, metrics };
  }
  function reset() {
    playing = false;
    draw(0);
  }
  let stroke = false;
  play.onclick = () => {
    if (time >= limit) time = stroke ? 3.72 : 0;
    playing = !playing;
  };
  $("#reset").onclick = reset;
  swap.onclick = () => {
    reversed = !reversed;
    fit();
    swap.textContent = reversed ? "Black attacks" : "White attacks";
    reset();
  };
  view.onchange = () => {
    stroke = false;
    fit();
  };
  window.onresize = fit;
  slider.oninput = () => {
    playing = false;
    draw(+slider.value);
  };
  $("#back").onclick = () => {
    reset();
    $("section").hidden = false;
  };
  $("#test").onclick = () => {
    $("section").hidden = true;
    stroke = false;
    view.selectedIndex = 0;
    $("#speed").value = "1";
    fit();
    time = 0;
    playing = true;
  };
  $("#stroke").disabled = false;
  $("#stroke").onclick = () => {
    $("section").hidden = true;
    stroke = true;
    view.selectedIndex = 1;
    $("#speed").value = ".25";
    fit();
    time = 3.72;
    playing = true;
  };
  $("#cue").onchange = (e) => {
    if (!e.target.value) return;
    playing = false;
    draw(+e.target.value);
    e.target.selectedIndex = 0;
  };
  $("#test").disabled = false;
  $("#test").textContent = "Test bishop exchange";
  fit();
  draw(0);
  window.study = {
    sample(t) {
      playing = false;
      return draw(t);
    },
    limit,
    record() {
      recording = true;
      fit();
    },
    Ray: T.Ray,
    overhead() {
      camera.position
        .copy(controls.target)
        .add(
          new T.Vector3(reversed ? -0.56 : 0.56, 3.1, reversed ? -0.56 : 0.56),
        );
      controls.update();
    },
    actors,
  };
  r.setAnimationLoop((now) => {
    if (playing) {
      time = Math.min(
        limit,
        time +
          T.MathUtils.clamp((now - last) / 1000, 0, 0.075) *
            Number($("#speed").value),
      );
      if (time >= limit) playing = false;
    }
    last = now;
    draw(time);
  });
}
import { actionTime, duration, scoreDelay, smooth } from "../../../camera.js";
import { beat } from "../../../direction.js";
import { pulse, clamp } from "../../../duels.js";
const V = (...v) => new T.Vector3(...v),
  Q = () => new T.Quaternion();
const spin = (x, y = 0, z = 0) => Q().setFromEuler(new T.Euler(x, y, z));
const mirror = (q) => new T.Quaternion(q.x, -q.y, -q.z, q.w);
const up = V(0, 1, 0);
// Bone deltas in Sun Guard bind space, with an X reflection to put the
// gripping hand on the same side as the production pawn.
function pawnRig(actor) {
  actor.updateMatrixWorld(true);
  const bones = {},
    bindQ = {},
    bindP = {},
    offset = {};
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    bindQ[b.name] = b.getWorldQuaternion(Q());
    bindP[b.name] = b.getWorldPosition(V());
    offset[b.name] = b.position.clone();
  });
  function set(n, q) {
    const b = bones[n];
    b.quaternion
      .copy(b.parent.getWorldQuaternion(Q()).invert())
      .multiply(q)
      .multiply(bindQ[n]);
    b.updateMatrixWorld(true);
  }
  const point = (n) => bones[n].getWorldPosition(V());
  const root = bones.Root;
  return (u, t, info, start) => {
    actor.scale.setScalar(1);
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const { block, counter, wind, kill } = beat(t);
    const yaw = u.rotation.y;
    const origin = u.position.clone();
    function local(p) {
      p = p.clone().sub(origin).applyAxisAngle(up, -yaw);
      p.x *= -1;
      return p;
    }
    const chest = mirror(u.spine.quaternion);

    const feet = [];
    const ankle = bindP.Foot1.y;
    const move = smooth(t / 0.225);
    const braced = smooth((t - 0.11) / 0.16);
    const face = info.yaw + Math.PI;
    for (const side of [-1, 1]) {
      const id = "Foot" + side;
      const begin = V(-bindP[id].x, ankle, 0)
        .applyAxisAngle(up, u.home)
        .add(start);
      {
        const dest = V(-side * 0.121, ankle, side * 0.091)
          .applyAxisAngle(up, face)
          .add(start);
        const v = smooth((move - (side === 1 ? 0 : 0.45)) / 0.55);
        const p = begin.lerp(dest, v);
        p.y += 0.055 * Math.sin(Math.PI * v) ** 2;
        const a =
          u.home +
          Math.atan2(Math.sin(face - u.home), Math.cos(face - u.home)) * v;
        feet.push({ side, target: local(p), q: spin(0, yaw - a) });
      }
    }
    const hip = bindP.Root.clone();
    {
      hip.y += Math.min(0, u.spine.position.y - u.rest) * 0.48 - 0.022 * braced;
      hip.z = -0.36 * (0.13 * counter - 0.082 * block);
    }
    for (const { side, target } of feet) {
      const d = bindP["Thigh" + side]
        .clone()
        .sub(bindP.Root)
        .add(hip)
        .sub(target);
      hip.y = Math.min(
        hip.y,
        target.y + Math.sqrt(Math.max(0.02, 0.454 ** 2 - d.x ** 2 - d.z ** 2)),
      );
    }
    root.position.copy(offset.Root).add(hip.sub(bindP.Root));
    set("Root", Q());
    set("Spine", chest);
    set("Head", chest.clone().multiply(mirror(u.head.quaternion)));
    const slopes = [];
    for (const { side, target, q } of feet) {
      const A = "Thigh" + side,
        B = "Shin" + side,
        C = "Foot" + side;
      const a = bindP[B].clone().sub(bindP[A]),
        b = bindP[C].clone().sub(bindP[B]);
      const delta = target.clone().sub(point(A)),
        axis = delta.clone().normalize();
      const l =
        (a.lengthSq() - b.lengthSq() + delta.lengthSq()) / (2 * delta.length());
      const pole = V(side * 0.18, 0, 1);
      const knee = pole
        .addScaledVector(axis, -axis.dot(pole))
        .normalize()
        .multiplyScalar(Math.sqrt(Math.max(0, a.lengthSq() - l * l)))
        .addScaledVector(axis, l);
      const thigh = Q().setFromUnitVectors(
        a.normalize(),
        knee.clone().normalize(),
      );
      set(A, thigh);
      set(
        B,
        Q().setFromUnitVectors(b.normalize(), delta.sub(knee).normalize()),
      );
      set(C, q);
      slopes.push(new T.Euler().setFromQuaternion(thigh).x);
    }
    set("Front", spin(Math.min(0, ...slopes) * 0.96));
    set("Back", spin(Math.max(0, ...slopes) * 0.85));
    const free = chest
      .clone()
      .multiply(mirror(u["arm-1"].quaternion))
      .multiply(spin(0, 0, 0.13));
    set("UpperArm1", free);
    set("Forearm1", free.multiply(mirror(u["fore-1"].quaternion)));
    const arm = u.arm1.rotation;

    const upper = chest
      .clone()
      .multiply(spin(arm.x * 0.64, -arm.y, -0.24 - arm.z * 0.53));
    set("UpperArm-1", upper);
    const fore = upper
      .clone()
      .multiply(
        spin(
          1.45 +
            u.fore1.rotation.x * 0.75 -
            0.61 * (1 - Math.max(block, counter, wind, kill)),
        ),
      );
    set("Forearm-1", fore);
    const hand = point("SpearHand");
    const direction = up
      .clone()
      .applyQuaternion(u.blade.getWorldQuaternion(Q()))
      .applyAxisAngle(up, -yaw);
    direction.x *= -1;
    const contact = info.staff.blockPoint
      .clone()
      .lerp(info.staff.parry, smooth((t - 0.365) / 0.063));
    const weight = Math.max(block, counter);
    const to = local(contact).sub(hand);
    const distance = to.length();
    // Offset of the socket from the hand pivot matters at the crossed blades.
    const grip = bindP.Pike_socket.clone().sub(bindP.SpearHand);
    const aim = Q().setFromUnitVectors(up, to.clone().normalize());
    const radial = grip.clone().applyQuaternion(aim);
    direction.lerp(to.clone().sub(radial).normalize(), weight).normalize();
    const handQ = Q().setFromUnitVectors(up, direction);
    if (weight > 0.001) {
      const shaft = grip.clone().applyQuaternion(handQ);
      const along =
        Math.sqrt(Math.max(0, distance ** 2 - grip.x ** 2 - grip.z ** 2)) -
        grip.y;
      const at = shaft.addScaledVector(direction, along);
      const correction = Q().setFromUnitVectors(
        at.normalize(),
        to.clone().normalize(),
      );
      handQ.premultiply(Q().slerp(correction, weight));
    }
    set("SpearHand", handQ);
    const socket = bones.Pike_socket;
    const extension =
      0.187 -
      0.09 * block +
      0.148 * counter -
      0.16 * pulse(t, 0.37, 0.403, 0.435);
    socket.position
      .copy(offset.Pike_socket)
      .addScaledVector(
        up.clone().applyQuaternion(bindQ.SpearHand.clone().invert()),
        extension,
      );
    actor.scale.x = -1;
    actor.position.copy(u.position);
    actor.rotation.y = yaw;
    actor.updateMatrixWorld(true);
    const pole = point("Pike_socket"),
      axis = up.clone().transformDirection(socket.matrixWorld);
    const delta = contact.clone().sub(pole);
    const along = delta.dot(axis);
    return {
      distance,
      extension,
      miss: delta.addScaledVector(axis, -along).length(),
      along,
      tail: pole.y - 0.6912 * axis.y,
      lowest: Math.min(point("Foot1").y, point("Foot-1").y),
      hip: point("Root").y,
    };
  };
}
review().catch((e) => {
  console.error(e);
  $("#test").textContent = "Load failed";
});

// All targets are measured in squares, in a frame looking along the capture diagonal.
function bishopRig(actor) {
  actor.updateMatrixWorld(true);
  const bones = {},
    bindQ = {},
    bindP = {},
    offset = {};
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    bindQ[b.name] = b.getWorldQuaternion(Q());
    bindP[b.name] = b.getWorldPosition(V());
    offset[b.name] = b.position.clone();
  });
  const point = (n) => bones[n].getWorldPosition(V());
  function set(n, q, shift = V()) {
    const b = bones[n],
      inv = b.parent.getWorldQuaternion(Q()).invert();
    b.position.copy(offset[n]).add(shift.applyQuaternion(inv));
    b.quaternion.copy(inv).multiply(q).multiply(bindQ[n]);
    b.updateMatrixWorld(true);
  }
  const along = (a, b) =>
    Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  return (u, t, info, start) => {
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const { block, counter } = beat(t);
    const ramp = (a, b) => smooth((t - a) / (b - a));
    const ready = ramp(0.008, 0.12),
      brace = ramp(0.15, 0.264);
    const load = ramp(0.43, 0.537),
      drive = ramp(0.526, 0.615),
      follow = ramp(0.593, 0.64);
    const phase = (t - 0.018) / 0.058;
    const walk = ready * (1 - brace),
      sway = Math.cos(Math.PI * (phase - 0.43)) * walk;
    const yaw = info.yaw;
    const angle = Math.atan2(Math.sin(u.home - yaw), Math.cos(u.home - yaw));
    const facing = spin(0, angle * (1 - ramp(0.028, 0.19)));
    const travel = 0.44 * (0.55 * clamp(phase / 4) + 0.45 * smooth(phase / 4));
    const base = V(
      0.032 * sway - 0.043 * counter,
      0,
      travel + 0.043 * block - 0.044 * counter - 0.026 * load + 0.097 * drive,
    );
    const feet = [];
    let sink =
      0.014 * ready +
      0.009 * walk * Math.sin(phase * Math.PI) ** 2 +
      0.02 * brace +
      0.023 * block +
      0.014 * counter -
      0.012 * load +
      0.065 * drive;
    for (const s of [-1, 1]) {
      const n = "Foot" + s;
      const target = bindP[n].clone().applyAxisAngle(up, angle);
      let lift = 0,
        turn = angle;
      for (const [index, distance] of s < 0
        ? [
            [0, 0.085],
            [2, 0.318],
          ]
        : [
            [1, 0.226],
            [3, 0.552],
          ]) {
        const v = clamp((phase - index) / 0.91),
          f = v * v * (3 - 2 * v);
        target.lerp(bindP[n].clone().add(V(s * 0.012, 0, distance)), f);
        turn *= 1 - f;
        lift += Math.sin(Math.PI * v) ** 2;
      }
      target.y += 0.047 * lift;
      feet.push({ s, target, lift, turn });
      const d = bindP["Thigh" + s]
        .clone()
        .applyQuaternion(facing)
        .add(base)
        .sub(target);
      sink = Math.max(
        sink,
        d.y - Math.sqrt(0.624 ** 2 - d.x * d.x - d.z * d.z),
      );
    }
    base.y = -sink;
    set("Root", facing, base);
    const chest = facing
      .clone()
      .multiply(
        spin(
          0.058 * ready +
            0.16 * block -
            0.13 * counter -
            0.08 * load +
            0.46 * drive +
            0.07 * follow,
          -0.044 * sway -
            0.34 * block +
            0.18 * counter +
            0.24 * load -
            0.67 * drive,
          0.042 * sway + 0.08 * counter,
        ),
      );
    set("Prelate", chest);
    set(
      "Portrait",
      spin(
        0.04 * ready + 0.12 * drive,
        angle * (1 - ramp(0.004, 0.098)) - 0.1 * block - 0.07 * drive,
      ),
    );
    for (const { s, target, lift, turn } of feet) {
      const a = "Thigh" + s,
        b = "Shin" + s,
        c = "Foot" + s;
      const upper = bindP[b].clone().sub(bindP[a]),
        lower = bindP[c].clone().sub(bindP[b]);
      const delta = target.clone().sub(point(a)),
        axis = delta.clone().normalize();
      const l =
        (upper.lengthSq() - lower.lengthSq() + delta.lengthSq()) /
        (2 * delta.length());
      const pole = V(0.018 * s, 0, 1).applyQuaternion(facing);
      const knee = pole
        .addScaledVector(axis, -axis.dot(pole))
        .normalize()
        .multiplyScalar(Math.sqrt(Math.max(0, upper.lengthSq() - l * l)))
        .addScaledVector(axis, l);
      set(
        a,
        along(upper.clone().applyQuaternion(facing), knee).multiply(facing),
      );
      set(
        b,
        along(lower.clone().applyQuaternion(facing), delta.sub(knee)).multiply(
          facing,
        ),
      );
      set(c, spin(0, turn));
      const advance = Math.max(
        0,
        target.clone().sub(base).applyQuaternion(facing.clone().invert()).z -
          bindP[c].z,
      );
      const flare = 1.65 * advance + 0.06 * lift + 0.046 * ready;
      set(
        "Robe" + s,
        facing.clone().multiply(spin(-flare)),
        V(-0.023 * sway, sink + 0.029 * ready + 0.05 * lift, 0),
      );
      set(
        "Stole" + s,
        facing
          .clone()
          .multiply(spin(-flare - 0.03 * ready, 0, s * 0.024 * ready)),
        V(0, sink * 0.55, 0),
      );
      set(
        "Fringe" + s,
        facing
          .clone()
          .multiply(
            spin(-flare - 0.05 * ready - 0.045 * counter - 0.09 * drive),
          ),
      );
    }
    set(
      "RearHem",
      facing.clone().multiply(spin(0.13 * ready)),
      V(0, sink + 0.014 * ready, 0),
    );
    set(
      "Mantle",
      facing.clone().multiply(spin(0.08 * ready + 0.085 * drive)),
      V(0, sink + 0.025 * ready, 0.06 * drive),
    );
    set("Train", facing.clone().multiply(spin(0.17 * ready + 0.06 * drive)));
    for (const s of [-1, 1])
      set(
        "Wing" + s,
        facing
          .clone()
          .multiply(spin(0.09 * ready + 0.06 * drive, 0, 0.045 * s * ready)),
      );
    const free = chest
      .clone()
      .multiply(
        spin(
          -0.18 * ready + 0.14 * sway - 0.24 * load + 0.51 * drive,
          0,
          -0.12 * ready,
        ),
      );
    set("Sleeve-1", free);
    set(
      "Forearm-1",
      free.clone().multiply(spin(-0.38 * ready - 0.22 * counter)),
    );
    // The hand slides down the shaft as it rises. The cross, haft and ferrule remain rigid.
    const curl = ramp(0.369, 0.438);
    const upperBeat = ramp(0.524, 0.604),
      lowerBeat = ramp(0.539, 0.612);
    const upper = bindP.Forearm1.clone().sub(bindP.Sleeve1);
    const lower = bindP.Grip.clone().sub(bindP.Forearm1);
    const a = upper
      .clone()
      .normalize()
      .lerp(V(0.54, -0.44, 0.71), ready)
      .lerp(V(0.33, -0.2, 0.92), block)
      .lerp(V(0.62, -0.26, 0.74), curl)
      .lerp(V(0.62, 0.71, 0.33), load)
      .lerp(V(0.32, -0.4, 0.83), upperBeat);
    const b = lower
      .clone()
      .normalize()
      .lerp(V(0.45, 0.32, 0.89), ready)
      .lerp(V(0.58, 0.04, 0.81), block)
      .lerp(V(0.57, 0.23, 0.8), curl)
      .lerp(V(0.53, 0.51, 0.68), load)
      .lerp(V(0.53, -0.28, 0.77), lowerBeat);
    set("Sleeve1", along(upper, a).premultiply(facing));
    set("Forearm1", along(lower, b).premultiply(facing));
    const hand = point("Grip"),
      slide = 0.264 * ramp(0.055, 0.254) + 0.013 * ramp(0.41, 0.533);
    const socket = bones.Cross_staff;
    socket.position
      .copy(offset.Cross_staff)
      .addScaledVector(
        up.clone().applyQuaternion(bindQ.Grip.clone().invert()),
        slide,
      );
    const aim = info.aim.clone().sub(start).applyAxisAngle(up, -yaw);
    const axis = V(0, 1, 0)
      .lerp(V(-0.04, 0.998, 0.025), ready)
      .lerp(V(-0.22, 0.95, 0.18), ramp(0.205, 0.275))
      .lerp(V(-0.54, 0.01, 0.84), block)
      .lerp(V(-0.13, 0.99, 0.04), curl)
      .lerp(V(-0.18, 0.86, -0.49), load)
      .normalize();
    const contactAxis = aim.clone().sub(hand).normalize();
    axis
      .lerp(contactAxis, ramp(0.542, 0.605))
      .normalize()
      .applyAxisAngle(V(1, 0, 0), 0.31 * follow)
      .applyQuaternion(facing);
    // Place the grip against the outside of the glove, clear of the cuff.
    const outward = hand.clone().sub(point("Forearm1"));
    outward.addScaledVector(axis, -axis.dot(outward)).normalize();
    set("Grip", along(up, axis), outward.multiplyScalar(0.011));
    socket.quaternion.copy(
      bindQ.Grip.clone()
        .invert()
        .multiply(spin(0, 0.99 * ramp(0.46, 0.57)))
        .multiply(bindQ.Cross_staff),
    );
    actor.rotation.y = yaw;
    actor.position.copy(start);
    actor.updateMatrixWorld(true);
    const wrist = point("Grip"),
      world = point("Strike"),
      dir = world.clone().sub(wrist).normalize();
    return {
      world,
      wrist,
      axis: dir,
      elbow: point("Forearm1"),
      shoulder: point("Sleeve1"),
      tail: wrist.y - (0.942 - slide) * dir.y,
      boots: [point("Foot1"), point("Foot-1")],
      blockPoint: wrist.clone().addScaledVector(dir, 0.33),
      parry: wrist.clone().addScaledVector(dir, -0.19),
      slide,
      aim: info.aim,
    };
  };
}
